# Vallyron Website

Read Content.md and docs/QA_REPORT.md before editing. Preserve the original Color, fonts and Logo and word mark folders. Keep the current phase black on white with system fonts and neutral borders. Omit uncertain claims and flag missing approvals in the QA report.

Keep shared navigation in src/content/navigation.ts and metadata in src/config/site.ts. Add new routes to both where appropriate. Prefer server components. Retain keyboard access, visible focus and semantic landmarks. Keep delivery credentials on the server and require confirmed downstream success.

Run the checks in README.md after changes. Test with synthetic data on loopback only. Never deploy or enable indexing without approval.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
