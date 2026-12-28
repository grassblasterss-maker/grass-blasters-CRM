# Jarvis command center 0.5 — source review build

This change adds an owner-only contract pipeline and practical planning tools, not a new live connection or a production deployment. In addition to the existing Clerk access, Jobber read, estimating and content pages:

- **Contracts:** public research snapshot dated Dec 27, 2026, official URLs, last-checked date, separate source status and owner pipeline stage, date-aware expiration Eastern Time, search/filter, validated local add/edit/remove, JSON import/export with deduplication, two documented public plan-taker contacts, procurement watch links, and whole-crew elapsed-hour bid calculator. The Dot daily contract watch runs separately; a future authenticated durable ingestion interface is needed to sync it. No external calls, submissions, registrations or outreach.
- **Growth:** three draft Facebook ad angles, brand/proof inputs, manual campaign review (unknown values remain unknown), distinct lead and booked-job inputs, attributed invoice value kept separate from collected revenue/profit, UTM link builder and seven-day draft organic calendar. Download drafts; no Meta connection or publication is implied by these tools.
- **Web/SEO:** service/location/keyword, draft headline, meta title/description and reviewed copy. Responsive preview, SEO checklist, escaped standalone HTML export with noindex/nofollow. No current website changes, analytics or ranking claims.
- **Market desk:** owner-local research watchlist and hypothetical long-position calculator from manually entered prices. No live quotes, broker connection, personalized trading instruction, order preview or execution.
- **Assistant:** existing voice navigation extended to new pages and contract summary; optional browser dictation and speech playback with owner-reviewed text submission. A server-only, tool-free OpenAI Responses API adapter is off by default. It requires `JARVIS_AI_ENABLED=true`, `OPENAI_API_KEY` and explicit `JARVIS_AI_MODEL`. Configure a project-scoped key and provider budget/rate limits first; API use may incur charges. Each explicit ask sends only the typed question, not application records, to OpenAI. The provider retains data according to its applicable terms; `store:false` is requested. No API request is sent while disabled. Browser voice is not a custom Jarvis voice. Production model/auth/mic verification remains necessary.

## Data and connection boundaries

Static records are publicly sourced, not private customer/company records. Contracts and research watchlist are local browser data scoped by the verified owner's user ID, not encrypted or synced; never store confidential records or credentials. Signing out clears visible/in-memory records; local data persists for that browser until removed or browser storage is cleared. Growth forms, calculators, website draft, and assistant responses are tab-only. Use exports for backup.

Existing server-enforced Clerk permissions remain; new owner tools are not granted to assistants. The optional AI server rejects non-owner requests and accepts a bounded question only. There are no model tools or automatic action permissions. Never use the existing machine key in browser JS.

## Next integration milestones

1. Add authenticated durable contract storage keyed by canonical source + external ID, verification timestamps, expiration, historical changes, and per-owner pipeline; connect Dot research only through a narrowly scoped server ingestion token with idempotency and audit log. Do not claim private Facebook Group search or live bid alerts before proving an authorized feed.
2. Reconcile live Jobber OAuth, reports and review status with approved runtime, then measure attribution using actual unique leads, distinct job records and invoice IDs rather than manual totals.
3. Scope marketing provider read-only access and establish reviewed creative drafts, campaign experimentation and organic queue. Publishing, sends and spend must remain separate approvals.
4. Add trusted website repo workflows with preview and approval before deploy, private draft storage and authorized Search Console/analytics reads.
5. Integrate licensed market-data read-only, label feed and timestamp; add paper portfolio journal and risk education. No actual security purchase, sale or broker execution.
6. Add configured assistant contextual reads only through server permissions, explicit user consent and minimal context. Real-time voice use short-lived credentials and review/confirm before any outside action.

## Test and release

`npm ci && npm run check && npm test`. This branch is not the deployed production source. Confirm hosting and current deployed source before merging or uploading. Verify existing login and every permitted workflow using a real preview account; do not replace production with an older base. Test owner/assistant roles, no-config failure, input validation, import/export, deadline cutoff and actual provider responses. The deploy and connections are not marked verified merely because tests pass.
