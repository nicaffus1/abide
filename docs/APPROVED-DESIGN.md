# Abide — approved product and experience specification
Status: owner-approved, 2026-12-05. This document supersedes conflicting earlier design proposals. Approval describes intended behavior, not completed implementation.

## Visual identity and garden
1. **Premium devotional + immersive world (D).** Refined, mature, Scripture-centered UI paired with rich immersive nature. Warm ivory, forest/sage, elegant typography; one shared garden subdued behind other pages and full-strength in Garden.
2. **Hand-painted storybook (D).** Sophisticated painterly textures, natural lighting, rich detail and gentle animation; no childish geometric/cartoon art.
3. **Tree-centered landscape (B).** Lifelong tree is the focal point, surrounded by river, greenery and environment.
4. **Natural Abide fruit tree (C/D hybrid).** Spreading branches, visible roots, green foliage, delicate blossoms and diverse fruits; distinctive but not fantastical.
5. **Lifelong growth and seasons (C).** Begin with a sapling, develop roots, trunk, branches and canopy, continue meaningful development after maturity.
6. **Activity-driven seasons (C).** Scripture engagement advances seasons instead of calendar time; preserve earned growth.
7. **Combined growth system (C).** All three activities contribute to growth; transcription develops roots/trunk/branches, memory develops fruit and diversity, meditation develops blossoms/foliage. Encourage balance without diminishing any activity.
8. **Comprehensive milestones (D).** Activity accomplishments, Bible book completion and topical studies unlock distinctive fruit/blossoms tied to Scripture milestones.
9. **Gentle wilting (B).** After inactivity, temporary drooping/muted foliage; recovery starts on return. No tree death or permanent loss of milestones/growth.
10. **Natural discovery with optional details (D).** Quiet growth, gentle milestone celebrations and optional garden journal of accomplishments and associated Scriptures. No prominent XP, levels or competitive scores.

## Scripture experience
11. **Brief introduction with optional personalization (D).** Beautiful skippable onboarding introduces biblical foundation, plants tree, offers theme choice and daily goal; no mandatory account.
12. **Guided journey with complete freedom (D).** Recommend connected daily passage while preserving independent activities/plans and prior progress.
13. **Comprehensive Scripture library (D).** All 66 books by Testament/book/chapter/verse, topical studies, curated plans, search, bookmarks and recent passages.
14. **Customizable immersive transcription (D).** Default inline verse-by-verse focus; optional traditional separate input and continuous chapter layout. Precise and relaxed modes, save/resume, personalized goals; not speed competition.
15. **Adaptive memorization (D).** Repetition, progressive missing words, first-letter hints, full recall and spaced reviews; adapt to difficulty and learning pace; support verses and chapters.
16. **Quiet meditation + private journaling (A/C).** Be Still and Journal only. Scripture-centered quiet, optional personal prayers/reflections. No guided questions, required timer or written response. This supersedes earlier Reflect mode.
17. **Time-based daily goals (A).** 5, 10, 15, 20 or 30 minutes across Scripture activities, not required verse quotas.
18. **Customizable time visibility (D).** Gentle home progress by default; optional visible timer or hidden display. Count quiet meditation even without interaction; do not count closed/background app.
19. **Balanced personalized home (D).** Garden hero, featured Scripture, daily time progress, personalized resume actions and memory reviews. Keep five tabs Home, Type, Garden, Memory, Meditate; settings from header.

## Personalization, privacy and supporting features
20. **Fully customizable reminders (D).** Opt-in daily time, Scripture encouragement, memory reviews, milestones and inactivity reminders; individual controls, quiet hours, frequency. No guilt-based notifications.
21. **Optional account with granular privacy (D).** Immediate guest use, selective backup/sync, export and permanent account deletion. Journal stays device-only by default.
22. **Quiet history with optional insights (D).** Lifelong chronological record and optional separate statistics; no comparisons, rankings, streak pressure or spiritual maturity scores.
23. **Customizable soundscape (D).** Independently adjustable water, wildlife, breeze and instrumental music; off until enabled; optional ambience in Scripture activities. Use appropriately licensed audio.
24. **Fully customizable living environment (D).** Three freely selectable launch environments: Mountain Refuge, Evening Stillness, Golden Meadow. Natural lighting, weather, wildlife with optional manual control; independent of activity seasons and growth.
25. **Fully customizable reading experience (D).** Refined themes, font, size, spacing, background opacity, focus mode, accessibility and optional coordination with garden.
26. **Seamless offline-first experience (D).** Complete Bible and core activities, garden, journal/history offline after initial setup; selective sync on reconnect; optional artwork/audio downloads to manage storage.
27. **Scripture with supporting references (B).** Cross-references, related Scripture and biblical word definitions; no unnecessary commentary, guided interpretation or AI-generated devotionals. Clearly identify reference sources.
28. **KJV first, expand later (B).** Complete KJV initial release; verify source fidelity and distribution rights by territory; extensible translation architecture.
29. **Comprehensive accessibility (D).** Screen reader semantics, high contrast, adjustable type, large touch targets, reduced motion, simplified mode and audio-assisted Scripture; graceful offline/audio fallback.
30. **Free initially, evaluate later (D).** No ads, subscriptions or paid features at launch. Revisit costs/adoption before any monetization decision.
31. **Premium foundation with incremental completion (D).** Cohesive high-quality visual foundation first, complete real functionality incrementally, automatic tested deployments, rollback checkpoints, autonomous routine troubleshooting, questions only for meaningful decisions; disclose unfinished features honestly.

## Biblical and operational guardrails
Psalm 1:1–3, John 15:4–5, Deuteronomy 17:18–20 and 2 Timothy 3:16–17 inform the experience. Garden activity is a metaphor for Scripture engagement, not a measure of salvation, divine favor, or spiritual maturity. Private data stays private; do not introduce social features. Earlier approved GitHub Pages production workflow remains in effect: scoped PRs, tests before merge, automatic deployment of tested routine improvements, explicit approval for destructive/security-sensitive changes or substantial deviations. Real iPhone verification is a separate release gate. No implementation status is implied by this specification.

## Superseding owner decision — personal manuscript (2026-12-05)
The central product is a lifelong personal manuscript modeled on Deuteronomy 17:18–20: copy, keep, read and obey. The canonical Bible is available as a source for transcription only until a passage is faithfully copied. Completed verses become permanent entries in the personal manuscript; reading, meditation, memorization, featured Scripture, bookmarks, references and study plans must not expose uncopied Scripture outside the transcription flow. Library discovery may show references and completion status, with a direct route to copy. Partial drafts are resumable but do not unlock the passage. Validate completed text against the canonical source even in relaxed mode; never silently preserve transcription errors as Scripture. Copying again must not delete the original record. Use a legible handwritten-style typeface for personal manuscript text and live typed text, with accessible alternatives and canonical text preserved as data. Maintain book/chapter/verse organization and chronological copying history. Imported legacy drafts must not be treated as verified completed verses without validation. Offline access and optional selective sync remain required. Growth and milestones must reflect verified transcription and subsequent engagement with copied passages. Preserve privacy and avoid implying that this app replaces access to a Bible or that its garden measures spiritual maturity. This decision supersedes earlier unrestricted library, independent passage access, and uncopied featured Scripture proposals. Implementation remains subject to tests and deployment verification.

## Default palette — Botanical Parchment
Owner selected Option B: warm aged-paper canvas #E9E2CF, parchment surfaces #F7F0DF, botanical ink #393F2F, olive accents #576343, muted sage rules #B9BEA0. Subtle local paper grain and ruled manuscript pages; no excessive distress. Preserve system/light/dark preferences, legible contrast, and the existing immersive garden palettes. Dark mode uses its own dark manuscript surfaces. Routine tested deployment is authorized.
