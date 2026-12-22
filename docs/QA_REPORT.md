# Foundation QA, 17 December 2026

Production build, strict type check, ESLint and formatting passed. Five Playwright tests passed in Chrome on Windows. The test harness starts and stops its own local server after a previous runner left port 3210 occupied.

## Coverage

- All eighteen active routes returned 200 (14 active submenu pages + Home, Our Work, Contact Us, Resources). Inactive /products/our-products and removed/missing routes returned 404. Checked refresh, unique titles, descriptions, a single H1, internal paths and fragment targets, and page/console errors.
- Document width stayed within the viewport on each page at 320, 375, 768, 1024, 1440 and 1920 CSS pixels. This checks horizontal overflow only.
- Axe reported no violations on the eighteen active pages at 320 and 1440. Keyboard tests covered skip navigation, FAQ expansion, menu disclosure, Escape focus restoration, submenu page navigation and back/forward history at both widths.
- Tested a software topic, empty form focus, server rejection, consent, downstream failure and successful retry using a local receiver. No real enquiries were sent.
- Reference review was limited to public page structure. Kept the short menu, grouped destinations and skip link. Reference sites were not tested on devices.

## Local measurements

Single unthrottled headless Chrome run on loopback at 1440 by 900 with a shared browser cache. PerformanceObserver sampled the first 1.5 seconds after load. Largest contentful paint was 192 ms on Home, 108 ms on Services and 112 ms on Contact. No layout shifts were observed during these windows. These samples cannot establish production performance. Lighthouse was unavailable. INP, field metrics, full-session CLS, screen reader behavior, physical devices, cross-browser rendering and a manual WCAG audit remain unverified.

## Before launch

- Configure a verified enquiry receiver and production origin. Review the data flow and draft policies before collecting personal details. Supply jurisdiction, retention period, privacy contact, email, phone, WhatsApp and social links. Keep indexing off until approval.
- Resolve Content.md markers for additional offerings, education, ownership, support and reply times. Confirm product status, Railway Chatbot description, second ERP identity and Vision Glass purpose.
- Supply `Vallyron_Content_Architecture(1).md` to replace interim copy on Services subsections, Client Projects descriptions, Incubation prose, Careers hiring process, and Solutions Hero/Industry/Impact copy. Confirm client-name publishing permissions for all seven Client Projects and leadership photos/biographies.
- Configure `ENQUIRY_WEBHOOK_URL` and `ENQUIRY_WEBHOOK_TOKEN` so both `/api/enquiries` and `/api/incubation` can deliver submissions.
- Supply verified Ranga Farms problem, outcome and approved quote, permissions and details for other projects, remaining team information and photographs. Confirm the monochrome wordmark asset before replacing text.
- Support currently accepts text. The screenshot invitation was omitted because attachments have no delivery path.

# Full-stack regression audit, 19 December 2026

**Overall: 7.2/10 as a monochrome foundation. Public launch: not approved.** Review only; no application code, branding assets, or deployment configuration changed.

## Executed checks

| Check                                                                  | Result                                                                                                                                                           |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ESLint, TypeScript, Prettier                                           | Passed in original project                                                                                                                                       |
| Production build in original OneDrive path                             | Blocked by EPERM removing a read-only/reparse-point directory under generated .next/static; build artifacts are incomplete                                       |
| Production build in isolated non-OneDrive copy                         | Passed                                                                                                                                                           |
| Chrome Playwright suite                                                | 5/5 passed: 18 active routes, 10 missing/removed paths, metadata, links/fragments, six viewport widths, axe at 320/1440, keyboard/history, enquiry failure/retry |
| Incubation success, invalid stage and non-boolean consent              | Passed with synthetic local webhook                                                                                                                              |
| Malformed JSON, cross-site requests, unsupported media, oversized body | Correctly returned 400, 403, 415, 413                                                                                                                            |
| Missing delivery configuration                                         | Both forms disabled; both APIs returned 503                                                                                                                      |
| Robots and sitemap                                                     | Noindex/nofollow, Disallow: /, 18 sitemap entries; inactive route excluded                                                                                       |
| Edge Playwright suite                                                  | Blocked by Edge launch/Crashpad failure; no application assertions executed                                                                                      |
| Supplemental desktop and mobile visual checks                          | Chrome at 1440 and 320: no observed clipping; 1024 header fits; expanded short mobile menu scrolls within viewport                                               |

Local unthrottled Chrome initial LCP samples: Home 168 ms, Software Engineering 92 ms, Contact 92 ms. Initial layout shift 0.00023 on Home and 0 on the other two routes. These are not production or field metrics.

## Findings and proposed fixes

| Priority | Finding / evidence                                                                                                                                                                                              | Proposed fix                                                                                                                                                                                                        |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P0       | Both API handlers trust any downstream 2xx status. Synthetic receiver returned 200 with sent:false to enquiries and 202 to incubation; both APIs returned 200 sent:true.                                        | Define and validate a receiver acknowledgement contract, reject negative/ambiguous acknowledgements, distinguish queued from confirmed delivery, and test both paths.                                               |
| P0       | Without receiver credentials both forms are disabled and there is no approved direct contact channel, so the site cannot receive real enquiries.                                                                | Verify a production receiver, add approved fallback contact details, and complete privacy/data-flow review before enabling submissions.                                                                             |
| P1       | Shared rate limit: after synthetic malformed requests exhausted the 30/minute anonymous bucket, incubation also returned 429. In-memory limiter resets with the process and is not shared across instances.     | Use trusted proxy-derived identity, per-route and global limits, shared durable store and Retry-After; preserve a bounded abuse budget for invalid traffic.                                                         |
| P1       | Retries after receiver persistence but before a response may create duplicate submissions; no idempotency key or receipt correlation is implemented.                                                            | Add an opaque idempotency key per submission, downstream deduplication, and integration tests for timeout after acceptance.                                                                                         |
| P1       | Hidden Our Products route returns 404, but direct contact query parameters topic=railway and topic=estate exposed demo headings.                                                                                | Gate publicly accepted topic keys and API normalization with the same product visibility settings; add regression tests. Future activation must update navigation, metadata and sitemap and respect global noindex. |
| P1       | Client Projects renders all seven names and specific claims despite publishing permissions marked CONFIRM. Home/Our Work/Stories also expose Ranga Farms.                                                       | Obtain written approval and verify descriptions; anonymize or omit entries pending confirmation.                                                                                                                    |
| P1       | The current phase requires system fonts, but rendered body uses Poppins and headings use Lora.                                                                                                                  | Use system stacks for this phase and defer custom font loading until authorized; retain original font assets.                                                                                                       |
| P1       | Normal production build failed in OneDrive (EPERM), whereas the identical source built in an isolated copy.                                                                                                     | Use a non-synced project checkout or resolve OneDrive permissions for generated output, then rebuild.                                                                                                               |
| P2       | Service-specific Discuss Project links retain the topic, but their final Let's Build CTA links to generic contact on all four service pages.                                                                    | Pass the corresponding topic to each Closing component. Check all CTA query values.                                                                                                                                 |
| P2       | Stories Engineering and Innovation categories contain no articles; Company includes the Customer Stories entry via special logic.                                                                               | Keep the honest empty state, or hide empty categories until approved articles exist; define intentional multi-category tagging.                                                                                     |
| P2       | Header disclosure buttons do not reveal Solutions links without JavaScript; this also affects mobile navigation.                                                                                                | Consider progressive enhancement with server-rendered native disclosure/fallback sitemap links, and test without hydration.                                                                                         |
| P2       | CSP restricts framing, base, objects and form actions but does not specify script-src/default-src; no full dependency advisory scan was run.                                                                    | Evaluate a compatible script/resource CSP in report-only mode, review HTTPS headers and run dependency/advisory checks before launch.                                                                               |
| P2       | Content.md lists an exact Intelligent Systems headline without “Practical”; rendered page adds it. About, Careers, services and solution copy use interim text; Our Work “case study” has only a short summary. | Reconcile the approved content architecture and rendered copy; substantiate case-study problem, deliverables and outcomes.                                                                                          |
| P2       | Contact includes Education as a requirement option although current service offering is unconfirmed; FAQ count is eight versus ten specified because two approvals are pending.                                 | Confirm offering/ownership/support before exposing claims; otherwise remove unapproved option and keep FAQ omissions documented.                                                                                    |
| P3       | Metadata and sitemap use localhost origin by default; correct for current local phase but unsuitable for production. Placeholder favicon is intentionally empty.                                                | Configure approved HTTPS origin, then approved icon/wordmark. Do not enable indexing without approval.                                                                                                              |

## Release approvals and outstanding tests

- Approve all client names/descriptions, case-study evidence, leadership roles, photos and biographies, and service claims (including education and specialized automotive/industrial capabilities). Resolve the inconsistent spelling of client names and leadership title against canonical records.
- Supply the referenced architecture document, approved product statuses, direct contact and social links, policy retention/contact/jurisdiction, and verified project ownership, support and reply time terms. Draft policies are not final.
- Run Firefox, WebKit/Safari and Edge on an environment where browsers launch; test physical devices, screen-reader behavior, manual WCAG checks, throttled Lighthouse/full-session performance, production receiver acceptance/deduplication, and dependency advisories. No public endpoints or real data were tested.
- The existing five tests are useful but need expanded assertions for negative 2xx acknowledgements, 202, shared limiter isolation, idempotency, no configuration, incubation success, topic visibility, CTA query strings and sitemap/indexing. No full security penetration test or production load test was performed.

# Remediation and retest, 19 December 2026

**Current foundation assessment: 9.1/10 (subjective review, not a certification).** All nine local Chromium tests passed after remediation. Launch is still gated by external approvals, production delivery infrastructure and production validation. The user confirmed permission to publish all seven client identities/case studies and deferred public contact details. Specific project outcomes, screenshots, biographies and unverified claims remain omitted or qualified.

## Resolved and verified

- Both API routes now share a bounded request parser, server validation, receiver configuration gate and acknowledgement contract. Negative JSON 200, empty 204 and downstream disconnect produce 502; 202 produces pending, never success. Confirmed 200/201 requires a nonempty receipt and matching receiver idempotency key.
- SQLite provides durable same-host rate budgets and atomic submission claims. Per-endpoint budgets are isolated under normal unilateral saturation; a larger aggregate ceiling protects the whole service. 429 includes Retry-After. Persistent keys and payload HMACs prevent duplicate forwarding after confirmation; conflicting payloads yield 409 and ambiguous delivery can be retried using the same key. Synthetic receiver regression verifies disconnect after persistence, retry, and local replay. The production receiver must implement durable deduplication; browser retries reuse keys within the same form session. Multi-host coordination remains a deployment architecture requirement.
- Both forms fail closed when receiver/storage configuration is missing. Production requires explicit ENABLE_SUBMISSIONS approval. No real destination or credentials were configured. No contact email/telephone/WhatsApp was invented; deferred by user.
- Inactive product demo topics are gated in UI and server normalization; route, navigation and sitemap share the visibility setting. Service closing CTAs preserve all four topics, Education is excluded pending approval, stories show populated categories using explicit multi-category tags, and the Intelligent Systems headline matches Content.md.
- System fonts restored, no original branding assets touched. Native no-JavaScript disclosure navigation provides access to every submenu; forms clearly require JavaScript. All tested width and accessibility checks passed.
- CSP now limits resource origins, retains inline hydration/styles necessary for static Next render, and permits eval only in development. It is a baseline, not a nonce-based strict CSP or penetration-test result.
- User-confirmed client identities preserved; project descriptions narrowed to known purposes. Content.md marks approval of client names and preserves missing details. The Ranga Farms outcome, client quotes and further case-study details await verified evidence.
- A fresh alternate .next-local output was used to avoid the damaged OneDrive .next directory. Build, start and test use the same VALLYRON_BUILD_DIR=local setting. Ignore rules cover generated files; a non-synced checkout is recommended if the alternate directory later becomes locked.

## Final executed checks

| Check                                                                                                                                      | Result                                                     |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------- |
| ESLint, strict TypeScript, Prettier                                                                                                        | Passed                                                     |
| Production build (alternate directory in project)                                                                                          | Passed, all 24 generated app entries                       |
| Chrome Playwright suite                                                                                                                    | 9/9 passed in 33.5 seconds                                 |
| All 18 public routes, 10 missing/inactive paths, link fragments, metadata, keyboard and six widths                                         | Passed                                                     |
| Automated axe accessibility at 320/1440                                                                                                    | No violations reported                                     |
| Contact failure/retry, both API receipt paths, invalid submissions, negative/empty/queued downstream responses, deduplication and conflict | Passed                                                     |
| Rate-limit isolation, missing configuration, CTA topics, story filters, inactive demo topics, no-JS navigation, robots and sitemap         | Passed                                                     |
| Initial local LCP samples: Home / software / contact                                                                                       | 156 / 72 / 80 ms; sampled layout shifts 0                  |
| Edge, Firefox, Safari, physical devices, production validation                                                                             | Not verified; earlier Edge launch failed before assertions |

## Remaining release gates

- User deferred direct contact details. Provide verified production receiver, token, HTTPS site origin, private writable state location, approved fallback contact fields and privacy/data-flow review before enabling collection.
- Receive approved detailed case-study outcomes, quotes and photographs; confirm leadership titles and biographies, legal terms, retention and privacy contact, Education, other service claims, social links, final favicon/wordmark and referenced content architecture file. No unapproved theme deployment or indexing.
- Confirm production receiver contract and real persistence/deduplication; for multiple hosts use a shared transactional storage service, deployment rate limits, request timeouts, and retention cleanup. Perform dependency advisory scan, independent security review, screen-reader/manual accessibility testing, cross-browser/physical-device coverage and production load/performance verification.
- No real enquiries were sent, nothing deployed, and indexing remains disabled. Original Color, fonts and Logo and word mark folders are preserved.

## Footer navigation correction

The missing Solutions footer group now uses the same four destinations as the header. The footer displays seven columns on wide screens, six navigation columns with a separate invitation row on smaller desktops, and reflows to three or two columns on tablets and mobiles. Content.md and the route map are synchronized. Social links remain omitted pending approved URLs.

Regression: ESLint, TypeScript and Prettier passed in the original workspace. The existing OneDrive generated-output lock prevented the local build (EPERM on .next-local/types); the same source built successfully in the isolated non-synced copy. All 10 Chrome tests passed in 38.7 seconds, including footer menu parity, seven viewport widths and navigation to Enterprise Solutions. Existing accessibility, routing and synthetic delivery tests passed. No deployment or indexing changes.

## Portfolio navigation consolidation

Client Projects is now the single public portfolio destination. Discover no longer repeats Our Work; Home and all four service-page portfolio CTAs use Explore Client Projects. The approved Ranga Farms case-study text and anchor have moved into Client Projects alongside all seven client entries, and Stories and Home case-study links target that anchor. The old /our-work URL permanently redirects to /products/client-projects, including preservation of the existing case-study fragment; it is excluded from the public sitemap and metadata route map. Content.md and the route map have been synchronized. Detailed client outcomes and quotes remain pending approval.

Regression: original workspace ESLint, TypeScript and Prettier passed. Production build in the isolated non-synced copy passed. All 11 Chrome tests passed (34.6 seconds), including 17 active public routes, sitemap exclusion, CTA naming/links, seven client entries, legacy 308 redirect and old/new case-study anchors. Existing footer, accessibility, responsive, keyboard and synthetic delivery tests passed. No deployment or indexing changes.

## Homepage section order

The home page now follows Hero, Who We Are, What We Build, Our Journey, How We Work, FAQ and CTA, in that order. Our Journey replaces Featured Work with three narrative stages based on existing company/project information; no unverified dates, metrics or milestones are asserted. The Ranga Farms case-study link remains connected to Client Projects. Discover links now include Our Journey and FAQ, and the final CTA remains connected to Contact Us. Content.md and the route map are synchronized. Original brand assets and existing monochrome phase are unchanged.

Regression: ESLint, TypeScript and Prettier passed in the original workspace; production build succeeded in an isolated non-synced copy. All 12 Chrome tests passed (37.0 seconds), including exact homepage section order, journey content, CTA, new Discover anchors, existing responsive/keyboard/accessibility checks and synthetic delivery tests. No deployment or indexing changes.

## Our Products navigation activation

At the user's request, Our Products is the first Products submenu and footer link, with a reachable /products/our-products page, synchronized metadata, route map and Content.md. Page visibility is now independent of demo approval. The catalogue honestly states that no items are publicly listed; existing draft names, descriptions, status and demo links require separate approval. The page remains noindex and product-specific enquiry topics are disabled. No product availability or launch claims were added.

Regression: original workspace ESLint, TypeScript and Prettier passed. Production build in the isolated non-synced copy passed. All 13 Chrome tests passed (37.2 seconds), including 18 active pages, desktop/mobile Products dropdown, footer, site map, no demo CTA, hidden demo topics, noindex, existing responsive/accessibility and synthetic delivery checks. No deployment or indexing changes.

## Homepage hero copy update

User-approved headline, tagline and two introductory paragraphs have replaced the homepage hero copy and matching Content.md entries. Existing hero links, closing CTA, remaining page sections, metadata, styling and brand assets are unchanged. The product wording describes the company direction only; individual product status, availability and demos remain unapproved and are not published.

Regression: original workspace ESLint, TypeScript and Prettier passed (hero source formatting corrected). Production build passed in the isolated non-OneDrive copy; generated homepage HTML contains the new hero text and original closing CTA. All 13 local Chromium tests passed (40.7 seconds), including responsive layout, accessibility, navigation, CTA and synthetic delivery tests. An additional PowerShell HTTP request timed out, but the browser suite and generated HTML verification succeeded. No deployment or indexing changes.

# Editorial overhaul and content retest, 20 December 2026

## Scope and editorial decisions

- Applied the user's supplied master prompt to all 18 rendered routes. The existing approved hero, seven-section homepage order, closing homepage CTA, route architecture, branding, monochrome styling, delivery contracts, form validation and indexing controls were retained.
- Services describe engineering methods, constraints and handover expectations. Solutions now describe recognisable workflows, intended benefits and relevant confirmed projects instead of repeating the capability catalogue. Removed or qualified unsupported claims about ECU/automotive work, industrial automation, specific platforms, fabrication arrangements, production and AI capabilities. No results, case-study metrics, testimonials, leadership histories or available products were invented.
- Improved the portfolio's known project scope and Ranga Farms context. Kept the seven approved client identities and original case-study anchor. Additional implementation details, photos and measured outcomes are explicitly not available for publication.
- Improved incubation, contact guidance, values, career copy, story copy and metadata. Resources now explains the actual conditional form data flow rather than announcing unverified privacy/legal promises. Existing legal drafts remain unapproved.
- Editorial decisions drew on the following public examples, not their wording: Sarvam's customer story structure (https://www.sarvam.ai/stories/aadhaar), Stripe's challenge/outcome case-study structure (https://stripe.com/customers/aurionpro), TI's distinction between design resources, evaluation and production (https://www.ti.com/en-us/design-development). These are reference examples only, not associations, claims or endorsements of Vallyron.
- Replaced the stale partial content inventory with current rendered copy for all 18 routes, metadata, link destinations and an internal approval register in Content.md. The original draft product names remain recorded privately, not published.

## Page ratings (subjective editorial assessment)

Prior figures are the previous review's page ratings, not the earlier 9.1 technical foundation assessment. Current weighted rubric (0-10 each): A authenticity 15%; C clarity 10%; P professionalism 10%; D depth 10%; T accuracy 10%; R relevance 10%; E evidence 15%; B brand differentiation 10%; V visual/content fit 5%; X conversion 5%. Rating a page higher does not indicate newly verified project evidence. All scores are judgement calls, not certification.

| Page                    | Prior | A / C / P / D / T / R / E / B / V / X  | Current | Remaining deduction                                                                 |
| ----------------------- | ----: | -------------------------------------- | ------: | ----------------------------------------------------------------------------------- |
| Home                    |   8.4 | 9 / 9 / 9 / 9 / 9 / 9 / 7 / 8 / 9 / 7  |     8.5 | Approved hero retained; project proof and direct contact still missing.             |
| Software Engineering    |   8.7 | 9 / 9 / 9 / 9 / 9 / 9 / 8 / 8 / 9 / 7  |     8.7 | Needs verified project screenshots, architecture and maintenance terms.             |
| Artificial Intelligence |   8.5 | 9 / 9 / 9 / 9 / 9 / 9 / 6 / 8 / 9 / 7  |     8.3 | No approved AI implementation/evaluation evidence.                                  |
| Hardware Engineering    |   8.0 | 9 / 9 / 9 / 8 / 9 / 9 / 6 / 8 / 9 / 7  |     8.3 | Prototype photos, capabilities and test evidence require approval.                  |
| Embedded Systems        |   8.0 | 9 / 9 / 9 / 8 / 9 / 9 / 6 / 8 / 9 / 7  |     8.3 | Device examples and platform/test evidence not approved.                            |
| Our Products            |   3.5 | 8 / 9 / 8 / 3 / 10 / 5 / 2 / 6 / 8 / 4 |     6.2 | Honest empty catalogue; approval, statuses and demos required.                      |
| Client Projects         |   6.8 | 8 / 9 / 9 / 6 / 9 / 8 / 6 / 8 / 9 / 7  |     7.8 | All seven scopes retained; detailed implementation/results/quotes absent.           |
| Incubation              |   7.8 | 9 / 9 / 9 / 8 / 9 / 9 / 6 / 8 / 9 / 5  |     8.2 | Confirmed collaboration terms and receiving channel absent.                         |
| Enterprise Solutions    |   7.8 | 9 / 9 / 9 / 9 / 9 / 10 / 8 / 9 / 9 / 7 |     8.8 | Case-study results and workflow illustrations not verified.                         |
| Business Automation     |   7.5 | 9 / 9 / 9 / 9 / 9 / 10 / 7 / 9 / 9 / 7 |     8.7 | TripArro workflow diagrams and measured results needed.                             |
| Intelligent Systems     |   7.2 | 9 / 9 / 9 / 9 / 9 / 9 / 6 / 9 / 9 / 7  |     8.4 | Actual AI system and evaluation evidence needed.                                    |
| Embedded Vision         |   6.8 | 9 / 9 / 9 / 8 / 9 / 9 / 6 / 9 / 9 / 7  |     8.3 | No approved device work examples; unsupported automotive/industrial claims removed. |
| About Us                |   7.5 | 9 / 9 / 9 / 8 / 9 / 8 / 7 / 8 / 9 / 7  |     8.3 | Founding motivation and dates would add depth.                                      |
| Leadership              |   4.5 | 7 / 9 / 8 / 3 / 7 / 5 / 3 / 5 / 8 / 5  |     5.8 | Role confirmation, bios and portraits required.                                     |
| Careers                 |   6.0 | 8 / 9 / 8 / 5 / 9 / 6 / 4 / 6 / 8 / 4  |     6.7 | No open positions or confirmed hiring details.                                      |
| Stories                 |   4.5 | 8 / 9 / 8 / 3 / 9 / 5 / 4 / 6 / 8 / 5  |     6.5 | One existing story; approved articles needed.                                       |
| Contact Us              |   5.0 | 8 / 9 / 9 / 7 / 10 / 8 / 4 / 6 / 9 / 2 |     7.3 | Delivery disabled without receiver; approved fallback deferred.                     |
| Resources               |   5.0 | 8 / 9 / 8 / 5 / 9 / 6 / 4 / 5 / 8 / 4  |     6.6 | Draft legal policies, privacy contact and support infrastructure approval required. |

Unweighted mean across current page scores: 7.8/10. The previous 7.1/10 was a holistic review and uses a different aggregation; do not treat it as a like-for-like mean. Copy quality has improved, but a perfect end-to-end score is not honest until evidence and operational release gates are resolved.

## Remaining approval requests and visual asset plan

- For each client: actual requirement, features, Vallyron's contribution, stack, completion status, observed results and approved screenshots/quote. Prioritise Ranga Farms, Sivakami Traders, ICC Industries and TripArro. Use real screen captures or approved workflow diagrams, not generated images as proof.
- For hardware/embedded: genuine prototype/PCB/device photography, supported MCU/protocol and platform list, actual test procedures/results and any confirmed external fabrication arrangements. Only show a documented architecture or label conceptual examples as such.
- For AI: approved demonstrations, example source documents where safe, evaluation criteria and limits. No inferred production deployments.
- For products: approved names, purpose, users, availability, status and images; keep product-specific demo topics inactive until approval.
- For company: founder motivation and milestones, confirmed role titles (including Thejas), approved role descriptions and portraits, recruiting process and approved social/contact details. No claims of hiring or specific benefits without approval.
- Confirm ownership, maintenance, support, reply-time terms, privacy/data-flow/retention, legal jurisdiction, direct contact channels and the production receiver. Contact details have previously been deferred. Neither form may collect real information until production approval.

## Verification results

| Check                                                  | Result                                                                                                                                              |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| ESLint, strict TypeScript, Prettier                    | Passed in original workspace after the content changes                                                                                              |
| Production build                                       | Passed in fresh non-OneDrive copy; all 24 generated app entries                                                                                     |
| Local browser regression                               | 14/14 Chromium tests passed in 41.9 seconds                                                                                                         |
| Routes and responsive layout                           | 18 active routes, six widths (320, 375, 768, 1024, 1440, 1920), metadata, links, keyboard, footer and no-JS navigation passed                       |
| Automated accessibility                                | axe at 320 and 1440 on all active pages: no violations reported                                                                                     |
| Form and API regressions                               | Synthetic loopback success/failure, receipt enforcement, retries, rate limits, deduplication, unconfigured forms, inactive demos and noindex passed |
| Editorial regression                                   | Known filler phrases, public placeholders, approved hero, project/solution distinction and draft legal boundaries passed                            |
| Rendered documentation                                 | Snapshot generated for all 18 routes against disabled forms on loopback                                                                             |
| Local sampled LCP / layout shift                       | Home 172 ms, software 100 ms, contact 72 ms; sampled shift 0 (not production field metrics)                                                         |
| Cross-browser, physical devices, production validation | Not executed in this pass; existing release gates still apply                                                                                       |

No production endpoint was contacted, no real data was submitted, no branding asset directories, dependency files, security, navigation logic or APIs were intentionally modified. No deployment or indexing enabled. The editorial regression is a guardrail for known phrases and approval boundaries, not proof of human authorship or universal AI detection.

# Rollback, 21 December 2026

Restored the recoverable 19 December snapshot, immediately before the 20 December editorial overhaul, at the user's request. This supersedes the editorial overhaul's current-state assessment above; the audit remains a historical record. No Git history was available to establish the exact boundaries of three separate master-prompt runs. The approved homepage hero and section order, 18-route navigation, client portfolio, system fonts, original brand folders, API acknowledgement and delivery safeguards, and indexing restrictions are preserved. The later editorial-only test was removed to match the restored 13-test baseline.

The pre-rollback changed files are backed up outside the project at `C:\workspace\vallyron-before-rollback-20261221-192457`. The current receiver contract and setup instructions in README.md were retained. The restoration is not byte-for-byte: draft legal/privacy copy was kept, unconfirmed executive title was omitted, unsupported automotive/industrial and fabrication claims were removed or qualified, and specialized AI, hardware and embedded capabilities are described as potential scope pending agreement. All existing external approvals remain outstanding, including product status, leadership roles, project proof, legal review, support, contact channels and verified production delivery. No deployment or real submissions were authorized.

Rollback verification: original workspace ESLint, strict TypeScript and Prettier passed (restored hero formatting corrected). Production build in a fresh non-OneDrive copy passed, with all 24 generated entries. All 13 Chromium regression tests passed (40.5 seconds): routes, metadata, responsive layout, axe, keyboard/history, synthetic delivery, receipt and idempotency, rate limits, disabled forms, footer, portfolio redirect, homepage section order, product visibility and noindex. No production endpoints contacted, and no real data submitted.

## Desktop hover navigation

The supplied recording shows a light, full-width Sarvam AI panel with illustrated cards and a darker OpenAI panel with prominent text links. Vallyron uses a light overlay with the four main menus centred in the header. Each panel stacks its links on the left and pairs them with a conceptual monochrome photo on the right. The panel switches as the pointer crosses the navigation. Click, touch and keyboard controls use the same links. [Sarvam AI](https://www.sarvam.ai/) · [OpenAI](https://openai.com/)

The four photos in `src/assets/navigation` were generated with the built-in image tool for the menu. The shared prompt called for photorealistic black-and-white editorial photography, wide 3:2 framing, soft directional daylight, realistic textures, and no text, logos, borders or watermarks. The subjects are a circuit board and probe, a generic enclosure and caliper, connected translucent modules, and hands working on plans. They are decorative concept imagery. Confirm the final menu imagery with the other visual approvals before launch.

ESLint, TypeScript and Prettier passed in the working project. The existing OneDrive lock blocked the build in `.next-local`. The production build and all 14 Chromium tests passed in fresh QA output using loopback and synthetic form data. The hover regression verifies menu centring, stacked links, photo loading, pointer movement into the panel, group switching, Escape, navigation and stable page layout. The Company panel was also visually checked at 1440 px.

Production approval is still pending for indexing, delivery, legal copy, direct contact details, and the content and brand items listed above.

## Who We Are typography

The homepage’s Who We Are section uses the supplied local Poppins Medium and ExtraBold fonts for a single centred, uppercase statement with selective underlining. The eyebrow, statement and About Us link share one centre line. The engineering sentence reflows on narrow screens, and the footer anchor is retained. Site-wide brand typography remains subject to approval.

## Website palette

The supplied palette now feeds shared tokens for all routes. Porcelain and Onyx are the default surface and text colours. Both Soft Linen shades distinguish alternate surfaces and interaction states. Burnt Peach highlights primary actions and the Who We Are underlines. The supplied palette files are preserved. This update is a local preview. Indexing and real form delivery still require their respective approvals and configuration.

## Monochrome preview refresh

The current preview uses black text on white, neutral borders and system fonts across all routes. The homepage uses a centred text-only hero and a responsive grid of four service links. The circuit-board image remains available in the Services menu as decorative concept imagery. The original brand asset folders are preserved.

Final brand colours, typefaces, wordmark and concept photography remain subject to approval. The existing release gates for product and project evidence, direct contact details, legal copy, production delivery and indexing still apply.

Lint, TypeScript and formatting passed in the workspace. A locked OneDrive build directory required a fresh QA copy for the production build and Chromium tests. Thirteen tests passed on the first run, and the unconfigured-form test passed after correcting its Next.js path in the QA copy. The text-only hero and its two actions were visually checked at 390 px and 1440 px. All browser and submission checks ran on loopback with synthetic data.

## Porcelain palette preview

The current preview uses Porcelain `#FAF9F5` as the continuous site background. Onyx is used for text and focus outlines, Soft Linen for section rules and interaction states, and Burnt Peach for primary buttons and small accents. The dropdown uses a subtle shadow to separate it from the page. The supplied brand asset folders are preserved.

Lint, TypeScript and formatting passed in the workspace. The production build and all 14 Chromium tests passed from a fresh QA copy on loopback with synthetic delivery data. Porcelain was verified on the page canvas, header and footer of all 18 active routes. The homepage, open Products menu, Software Engineering page and contact form were visually reviewed at 390 px and 1440 px. Onyx text contrasts with Burnt Peach at 5.90:1 and with its hover shade at 5.17:1. Form field borders contrast with Porcelain at 4.54:1.

Production launch, indexing, live form delivery, legal copy, brand assets and the content approvals listed above remain pending.

## Homepage process and service sections

Who We Are uses the user's five-line statement. Its label uses local Poppins SemiBold, and its statement and story link use local Lora. Font loading and wrapping were checked at 320, 390 and 1440 px. Other homepage sections use system typefaces.

What We Build uses the four existing service descriptions, links and concept photos in a Porcelain carousel. Normal vertical scrolling advances the cards sideways and releases the frame into Our Journey at the last position. Buttons and horizontal swipes remain available. Reduced-motion preferences and viewports too short for the frame use the manual carousel. Desktop wheel scrolling, mobile touch scrolling and the release at the final card were checked on loopback. [Cadence scroll reference](https://cadence-carousel.framer.website/scroll)

How We Work uses five native disclosures with Discover open by default. Desktop shows one expanded panel beside four narrow selectors, and mobile stacks all five. Each open panel shows the existing description and a short list of discussion topics. Layout and switching were visually reviewed at 390 and 1440 px. [Sarvam layout reference](https://www.sarvam.ai/)

Lint, TypeScript and formatting passed in the workspace. The production build and all 17 Chromium tests passed in a fresh QA copy on loopback with synthetic data. The regression suite covers carousel pinning and release, keyboard controls and process panel switching with JavaScript disabled.

The reused concept photos and public brand presentation still require approval before launch. Existing legal, production delivery and indexing approvals remain outstanding.

### What We Build scroll alignment

The pinned frame includes the section label, headline, service cards and controls. Each scroll step settles at an aligned card edge. Short desktop viewports use a more compact card layout to keep the entire frame visible through the horizontal sequence. The frame releases into Our Journey at the final position. Verified at 1620 × 748, 1440 × 900 and 390 × 844. The production build and all 17 Chromium tests passed using the existing loopback QA setup.

### Homepage FAQ typography

The eight published questions use a centred, numbered accordion with Lora for the heading and questions and Poppins Regular for the answers. The first answer opens by default, and the native disclosures keep one answer open at a time. The wording and destinations are unchanged. Font loading, wrapping and keyboard toggling were verified at 1440 and 390 px. Existing content and launch approvals still apply. [FAQ reference](https://reliable-stage-359934.framer.app/)

### Colour concept photography

The four colour editions are saved as `company-color.webp`, `products-color.webp`, `services-color.webp` and `solutions-color.webp` in `src/assets/navigation/`. The homepage carousel and desktop dropdowns share the same 960 × 640 WebP files. The monochrome source files are retained. All four colour assets decoded in both desktop placements, and the first carousel asset was also verified at 390 px.

The built-in ImageGen edits retained the original framing, daylight and subject arrangement, with realistic material colours and restrained warm-neutral grading. The workshop uses indigo, pale oak and natural skin tones. The enclosure uses terracotta aluminium with steel and brass. The circuit board uses a green solder mask with copper-gold contacts. The modular electronics use clear cases with green boards and copper coils. These remain decorative concept images pending launch approval.

### Responsive section spacing

Adjacent content sections share one responsive spacing value. Each section contributes half the gap, and the closing invitation uses the same spacing outside its border. Computed spacing was checked on the homepage, Software Engineering and Contact at 390 and 1440 px. Existing launch approvals still apply.

Main content sections and route introductions now have a minimum height of one viewport. Shorter content is vertically centred, and longer content can extend beyond the viewport. The carousel retains its own scroll travel within its section. The homepage regression checks minimum section height at desktop and mobile widths.

### Our Journey client logos

Our Journey displays the seven supplied marks in colour, with a pause control and a static layout for reduced motion. The names shown with the artwork follow the supplied marks, including ICC Industry and Dev Farms. Confirm those spellings against the existing project listings and confirm logo usage for production launch. [Reflexlabs layout reference](https://www.reflexlabs.ai/)

The logo strip now displays grayscale marks by default and restores the supplied colours on hover or press. White image backgrounds blend into the Porcelain canvas in both states. The supplied artwork files retain their original colours and backgrounds.
