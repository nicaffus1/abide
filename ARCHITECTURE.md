# Abide technical architecture

## Stack
Owner approved React, TypeScript, Vite, IndexedDB, service worker, Firebase, lightweight layered garden animation, Vitest, Playwright, Cloudflare Pages previews and GitHub Pages production. Use pinned compatible dependencies and lockfile; validate installation and builds in foundation PR. Retain GitHub Pages at /abide/ with environment-specific Vite base, manifest start_url/scope, service worker scope and hash routing or equivalent static-host-compatible navigation. Cloudflare preview base is /; never point preview at production data. Cloudflare recommends Workers Static Assets for new sites; Pages remains a supported option for the approved preview workflow, subject to actual account setup.

## Modules and data
- App shell and reusable design tokens/components; Home, Type, Garden, Memory, Meditate, Settings.
- Scripture repository: versioned translation metadata, canonical book/chapter/verse IDs and validated local text; separate content from UI. Candidate source https://www.ebible.org/find/show.php?id=eng-kjv2006; verify edition, completeness, exact text, distribution rights and attribution before bundling. KJV public domain in US; review UK rights and international release. Additional translations require rights review.
- Local-first IndexedDB repository: versioned schemas, transactional writes, durable drafts, activity records with unique IDs, memory review records, journals, goals and preferences. Request persistent storage where available; warn local-only users about storage eviction, provide export/import and test recovery. Never clear user data during service worker update.
- Service worker: versioned application shell and licensed Scripture/scene assets; explicit offline readiness, cache update and migration tests. No caching private authenticated responses in shared caches. Core activities usable offline after initial setup; sync on reconnect while app is running, not guaranteed while closed.
- Firebase Auth and Firestore: optional accounts; isolated per-user data with deny-by-default rules and emulator tests. Separate preview/test and production projects; no production credentials or data in previews. Guest-to-account migration must preserve local data and avoid duplicates. Use stable event IDs and idempotent merges; keep concurrent journal edits as recoverable versions rather than blindly overwriting. Firestore last-write-wins is insufficient for all records; design explicit conflict policies for preferences, drafts, journals and review history. Export and deletion must cover local and remote data; prevent deleted records being resurrected by stale clients. No secrets in repo or client. No journal content in telemetry. Review child privacy/consent and applicable laws before enabling children's cloud accounts; local-only experience first if necessary.
- Garden: independent derived progression state from activity records; separate renderer and theme asset manifests. Three freely selectable themes: Mountain Refuge, Evening Stillness, Golden Meadow. Lightweight layered CSS/SVG/canvas animation with static/reduced-motion fallback; profile real iPhone performance before choosing heavier renderer. Same scene state throughout app; subdued backgrounds on non-garden pages. No progress loss on theme change. Exact growth/recovery rules and original assets remain open.
- Notifications: optional, separate settings, permission initiated by user. iOS web push requires supported installed web app and permission; verify real-device behavior and backend scheduling before promising delivery. Cloudflare Workers may be added for secure server-side scheduling only when necessary.

## Development and release gates
1. Foundation branch: scaffold modular app, navigation, manifest/icons, offline shell, versioned local storage, test harness and CI. No production user data.
2. Configure GitHub Actions build/test and main-only approved production deployment; branch protection or equivalent required checks; confirm permissions and hosting settings. Cloudflare branch preview with isolated data, access controls as appropriate. No automatic preview-to-production promotion.
3. Validate Scripture dataset and offline access; implement transcription, memory, meditation and basic progression as separate scoped PRs.
4. Add original theme assets, preferences, onboarding, account/sync and notifications in scoped phases; confirm exact launch scope against PRODUCT.md, including offline and privacy requirements.
5. Release checks: lint/typecheck/build, Vitest unit tests, Playwright browser tests including offline/reload/update, migration and sync conflict tests, rules emulator tests, real iPhone install/keyboard/reduced-motion/performance review, backup/restore test and owner approval. Tag known-good releases. Revert code by PR; database rollback requires separate recovery plan.

## Documentation verification
- Vite static deployment: https://vite.dev/guide/static-deploy.html
- Firestore offline behavior: https://firebase.google.com/docs/firestore/manage-data/enable-offline
- Cloudflare previews: https://developers.cloudflare.com/pages/configuration/preview-deployments/
- WebKit storage policy: https://webkit.org/blog/14403/updates-to-storage-policy/
- WebKit web push: https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/
- KJV rights: https://guides.library.yale.edu/newtestament/kjv

Capabilities verified against documentation, not tested in Abide. Account configuration, branch protection, CI, preview deployment, actual dependencies, dataset integrity, child privacy compliance and device behavior remain unverified. No app code or infrastructure changed in this documentation PR.
