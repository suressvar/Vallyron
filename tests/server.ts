import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { setTimeout as delay } from "node:timers/promises";

export default async function start() {
  const db = join(
    mkdtempSync(join(tmpdir(), "vallyron-qa-")),
    "submissions.sqlite",
  );
  const child = spawn(
    process.execPath,
    [
      "node_modules/next/dist/bin/next",
      "start",
      "-H",
      "127.0.0.1",
      "-p",
      "3212",
    ],
    {
      stdio: "inherit",
      env: {
        ...process.env,
        ENQUIRY_WEBHOOK_URL: "http://127.0.0.1:3211",
        ENQUIRY_WEBHOOK_TOKEN: "local-test",
        TRUST_REAL_IP: "false",
        ENABLE_LOCAL_SUBMISSIONS: "true",
        ENABLE_SUBMISSIONS: "false",
        SUBMISSION_DB_PATH: db,
      },
    },
  );
  const stop = () => {
    child.kill();
  };
  process.once("exit", stop);
  for (let i = 0; i < 100; i++) {
    await delay(200);
    if (child.exitCode !== null) throw new Error("Test server exited");
    const response = await fetch("http://127.0.0.1:3212/company/contact", {
      signal: AbortSignal.timeout(2000),
    }).catch(() => null);
    if (response?.ok && (await response.text()).includes("Send Enquiry"))
      return stop;
  }
  stop();
  throw new Error("Test server unavailable");
}
