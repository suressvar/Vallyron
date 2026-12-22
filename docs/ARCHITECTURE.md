# Application architecture

Next.js App Router, React, strict TypeScript and CSS Modules. The root layout renders shared landmarks and Organization JSON-LD. Six content pages are generated at build time. Contact reads the topic query and delivery configuration per request. Navigation state and form state live in client components. Native details elements handle FAQs.

Content.md supplies copy. Shared lists live in src/content. Page-specific text lives beside each route. src/config/site.ts defines public routes and metadata. next.config.ts scopes build tracing to the project and sets response headers.

## Enquiry contract

POST JSON to /api/enquiries with name, email, requirement, description and boolean consent. Optional strings are phone, timeline, company and topic. src/content/enquiry.ts defines allowed values and validation for both sides. The server caps input at 32 KiB and forwards normalized fields with a human-readable topic and bearer authentication. The receiver must acknowledge acceptance with 2xx within eight seconds. Redirects fail. No local database or retry queue exists.

Invalid requests return 400, 403, 413, 415 or 422. A per-process minute window allows 30 shared attempts or five per trusted IP before 429. Use shared upstream limits for multiple instances. Missing configuration returns 503 and delivery errors return 502. A timeout can occur after receipt, so check for duplicate enquiries downstream.
