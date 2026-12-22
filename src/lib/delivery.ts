import { createHash, createHmac, randomUUID } from "node:crypto";
import { isIP } from "node:net";
import { DatabaseSync } from "node:sqlite";
import { isAbsolute } from "node:path";

export type SubmissionKind = "enquiries" | "incubation";
type Target = { url: URL; token: string; path: string };

export function destination(): Target | null {
  const token = process.env.ENQUIRY_WEBHOOK_TOKEN?.trim();
  const value = process.env.ENQUIRY_WEBHOOK_URL;
  const path = process.env.SUBMISSION_DB_PATH;
  if (!token || !value || !path || !isAbsolute(path) || !URL.canParse(value))
    return null;
  const url = new URL(value);
  if (url.username || url.password || url.hash) return null;
  const local = url.protocol === "http:" && url.hostname === "127.0.0.1";
  if (
    !local &&
    (url.protocol !== "https:" || process.env.ENABLE_SUBMISSIONS !== "true")
  )
    return null;
  if (local && process.env.ENABLE_LOCAL_SUBMISSIONS !== "true") return null;
  return { url, token, path };
}

let database: DatabaseSync | undefined;
let databasePath: string | undefined;
function store(path: string) {
  if (database && databasePath === path) return database;
  database?.close();
  database = new DatabaseSync(path);
  databasePath = path;
  database.exec(`
    PRAGMA busy_timeout = 5000;
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS limits (key TEXT PRIMARY KEY, count INTEGER NOT NULL, until INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS submissions (key TEXT PRIMARY KEY, digest TEXT NOT NULL, state TEXT NOT NULL, lease TEXT NOT NULL, until INTEGER NOT NULL, expires INTEGER NOT NULL);
  `);
  return database;
}

export function deliveryEnabled() {
  const target = destination();
  if (!target) return false;
  try {
    store(target.path);
    return true;
  } catch {
    return false;
  }
}
const minute = 60_000;
const retention = 24 * 60 * minute;
function rate(db: DatabaseSync, key: string, limit: number, now: number) {
  const row = db
    .prepare(
      `
    INSERT INTO limits(key,count,until) VALUES (?,1,?)
    ON CONFLICT(key) DO UPDATE SET count=CASE WHEN until<=? THEN 1 ELSE count+1 END,
      until=CASE WHEN until<=? THEN excluded.until ELSE until END
    RETURNING count,until
  `,
    )
    .get(key, now + minute, now, now) as { count: number; until: number };
  return row.count > limit
    ? Math.max(1, Math.ceil((row.until - now) / 1000))
    : 0;
}
function limit(
  db: DatabaseSync,
  target: Target,
  kind: SubmissionKind,
  headers: Headers,
) {
  const now = Date.now();
  db.prepare("DELETE FROM limits WHERE until<=?").run(now);
  const address = headers.get("x-real-ip") || "";
  const trusted = process.env.TRUST_REAL_IP === "true" && isIP(address);
  const identity = trusted
    ? createHmac("sha256", target.token).update(address).digest("hex")
    : "shared";
  // Separate per-endpoint budgets, with a larger aggregate ceiling for abuse.
  const scoped = rate(db, kind + ":" + identity, trusted ? 5 : 30, now);
  const aggregate = rate(db, "global", 120, now);
  return Math.max(scoped, aggregate);
}
const fail = (status: number, extra: object = {}, headers?: HeadersInit) =>
  Response.json({ sent: false, ...extra }, { status, headers });

const maxBytes = 32768;
async function readJson(body: ReadableStream<Uint8Array>, max: number) {
  const reader = body.getReader();
  const buffer = new Uint8Array(max);
  let length = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (length + value.length > max) {
        await reader.cancel();
        throw new RangeError("Body too large");
      }
      buffer.set(value, length);
      length += value.length;
    }
    return JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(
        buffer.subarray(0, length),
      ),
    ) as unknown;
  } finally {
    reader.releaseLock();
  }
}

type Validation = (input: unknown) => { errors: object; data: object };
export async function submit(
  request: Request,
  kind: SubmissionKind,
  validate: Validation,
) {
  const headers = request.headers;
  if (headers.get("sec-fetch-site") === "cross-site") return fail(403);
  const target = destination();
  let db: DatabaseSync | undefined;
  if (target) {
    try {
      db = store(target.path);
      const retry = limit(db, target, kind, headers);
      if (retry) return fail(429, {}, { "Retry-After": String(retry) });
    } catch {
      return fail(503);
    }
  }
  if (
    headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  )
    return fail(415);
  if (Number(headers.get("content-length")) > maxBytes) return fail(413);
  if (!request.body) return fail(400);
  let input: unknown;
  try {
    input = await readJson(request.body, maxBytes);
  } catch (error) {
    return fail(error instanceof RangeError ? 413 : 400);
  }
  const { errors, data } = validate(input);
  if (Object.keys(errors).length) return fail(422, { errors });
  if (!target || !db) return fail(503);

  const id = headers.get("idempotency-key");
  if (
    !id ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      id,
    )
  )
    return fail(400);
  const key = kind + ":" + id.toLowerCase();
  const payload = JSON.stringify({
    type: kind === "enquiries" ? "enquiry" : "incubation",
    ...data,
  });
  const digest = createHmac("sha256", target.token)
    .update(payload)
    .digest("hex");
  const lease = randomUUID();
  const now = Date.now();
  try {
    db.prepare("DELETE FROM submissions WHERE expires<=?").run(now);
    // Atomic claim across processes using the same local database.
    const claimed = db
      .prepare(
        `
      INSERT INTO submissions(key,digest,state,lease,until,expires) VALUES (?,?,'pending',?,?,?)
      ON CONFLICT(key) DO UPDATE SET lease=excluded.lease,until=excluded.until,expires=excluded.expires
      WHERE submissions.digest=excluded.digest AND submissions.state='pending' AND submissions.until<=?
      RETURNING lease
    `,
      )
      .get(key, digest, lease, now + 15_000, now + retention, now);
    if (!claimed) {
      const existing = db
        .prepare("SELECT digest,state FROM submissions WHERE key=?")
        .get(key) as { digest: string; state: string } | undefined;
      if (existing?.digest !== digest) return fail(409, { conflict: true });
      if (existing.state === "confirmed") return Response.json({ sent: true });
      return fail(202, { pending: true }, { "Retry-After": "15" });
    }
  } catch {
    return fail(503);
  }
  try {
    const receiptKey = createHash("sha256").update(key).digest("hex");
    const response = await fetch(target.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + target.token,
        "Idempotency-Key": receiptKey,
      },
      body: payload,
      redirect: "error",
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (response.status === 202) {
      await response.body?.cancel();
      return fail(202, { pending: true }, { "Retry-After": "15" });
    }
    if (
      ![200, 201].includes(response.status) ||
      !response.body ||
      !response.headers
        .get("content-type")
        ?.toLowerCase()
        .startsWith("application/json")
    ) {
      await response.body?.cancel();
      return fail(502);
    }
    const ack = (await readJson(response.body, 4096)) as {
      sent?: unknown;
      receipt?: unknown;
      idempotencyKey?: unknown;
    } | null;
    if (
      ack?.sent !== true ||
      typeof ack.receipt !== "string" ||
      !ack.receipt.trim() ||
      ack.receipt.length > 256 ||
      ack.idempotencyKey !== receiptKey
    )
      return fail(502);
    db.prepare(
      "UPDATE submissions SET state='confirmed' WHERE key=? AND lease=?",
    ).run(key, lease);
    return Response.json({ sent: true });
  } catch {
    return fail(502);
  } finally {
    // Failed or ambiguous deliveries are retryable with the SAME key; the receiver
    // must persist/deduplicate that key before answering with a confirmed receipt.
    try {
      db.prepare(
        "UPDATE submissions SET until=0 WHERE key=? AND lease=? AND state='pending'",
      ).run(key, lease);
    } catch {}
  }
}
