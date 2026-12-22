# Vallyron Technologies

Use Node.js 24.13+ (tested with Node 26.3.1) and npm. From the Vallyron folder, run `npm ci` on a fresh checkout, then `npm run dev`. Open http://localhost:3000. On Windows, use npm.cmd if PowerShell blocks npm.ps1.

## Production and checks

Stop the development server before building. Run `npm run lint`, `npm run typecheck`, `npm run format:check`, `npm run build`, then `npm test`. Tests launch a private production server on port 3212 and a temporary webhook on 3211. Install Chrome or set PW_CHANNEL to msedge for installed Edge. Run `npm start` to serve the build. A Node server is required for contact and API routes.

## Configuration

Copy .env.example to .env.local for local overrides. Restart after edits and rebuild when changing the site origin or indexing.

- SITE_URL sets the absolute origin for canonical links, Open Graph, organization data and sitemap. Set the actual HTTPS origin before launch.
- ALLOW_INDEXING defaults to false. Enable only after content and legal approval on the production HTTPS origin.
- ENQUIRY_WEBHOOK_URL and ENQUIRY_WEBHOOK_TOKEN identify the approved receiver. Use HTTPS and a server-only token. HTTP is accepted only on 127.0.0.1 with ENABLE_LOCAL_SUBMISSIONS=true for synthetic tests. Production requires ENABLE_SUBMISSIONS=true after approval, and SUBMISSION_DB_PATH must point to a writable private absolute SQLite file path. Without configuration the form is disabled.
- TRUST_REAL_IP defaults to false. Enable only if the reverse proxy overwrites X-Real-IP and direct access is blocked.

See [architecture](docs/ARCHITECTURE.md), [routes](docs/SITEMAP.md), [components](docs/COMPONENTS.md), [styling](docs/DESIGN_SYSTEM.md) and [verification and release gaps](docs/QA_REPORT.md).

## Receiver contract and submission safety

Both forms send a normalized JSON payload with a type discriminator and a server-generated Idempotency-Key header to the configured receiver. The receiver must durably deduplicate that key, persist the accepted submission before acknowledgement and return HTTP 200 or 201 with JSON containing sent: true, a nonempty receipt (at most 256 characters), and idempotencyKey equal to the supplied header. A 202 means delivery is pending, and all other statuses or incomplete acknowledgements fail closed. Retry the same body with the same key after an ambiguous result; never create a second record for the same key. Receiver implementation, retention and privacy approvals are external launch requirements.

The server uses SQLite for cross-process rate limits and submission claims on one host. The database stores keyed hashes, opaque request keys, status and expiration rather than form content, and expires submission state after 24 hours on subsequent activity. Do not commit the database or place it under a public or synced directory. Restrict its directory permissions; set an appropriate retention/deletion process. For multiple hosts or serverless deployment, replace this store with a shared transactional service and confirm receiver-side deduplication and durability. The rate limit uses a verified proxy client IP only when TRUST_REAL_IP is explicitly enabled; otherwise per-endpoint shared budgets apply, plus a larger global ceiling.

### Windows OneDrive build issue

Prefer development in a normal non-synced checkout. If existing generated .next files are locked, the following PowerShell commands use a fresh ignored .next-local output without deleting original assets. Set the same environment variable for build, start and test:

    $env:VALLYRON_BUILD_DIR = "local"
    npm.cmd run lint
    npm.cmd run typecheck
    npm.cmd run format:check
    npm.cmd run build
    npm.cmd test

If OneDrive later locks the alternate output too, move the checkout outside OneDrive. Do not delete synced source directories.
