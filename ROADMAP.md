# Abide implementation roadmap

Authoritative requirements: [31 approved decisions](docs/APPROVED-DESIGN.md). Routine scoped changes use PRs, automated checks, then automatic GitHub Pages deployment. Revert individual releases if needed. No claim of release readiness until each acceptance gate is verified.

| Phase | Deliverable | Acceptance gate |
| --- | --- | --- |
| 1 | Premium foundation and onboarding | Original painterly artwork integrated with reusable growth layers; cohesive six-screen design; skippable introduction; theme choice; comfortable iPhone layout, reduced motion, contrast and dark mode |
| 2 | Complete Scripture library | Verified KJV source/rights; all 66 books; book/chapter/verse picker, search, bookmarks, recent history; reliable offline indexing |
| 3 | Transcription | Inline default, traditional/continuous alternatives; precise/relaxed feedback; resume independently by passage, correct completion tracking |
| 4 | Memorization | Real accuracy checking, progressively reduced hints, independent collection, difficulty-aware spaced reviews; tests for scheduling |
| 5 | Meditation and private journal | Quiet Scripture focus and journal only; per-entry storage, editing, local privacy, export; no guided questions or required timer |
| 6 | Living garden | Persistent lifelong tree, activity seasons, distinct growth and milestones, temporary wilt/recovery, optional journal; environment independent of progress |
| 7 | Daily rhythm and personal history | Independent activity resumes, connected recommended passage, daily time goal with visibility options, foreground-only engagement accounting, quiet history |
| 8 | Accounts and notifications | Optional auth, verified access rules and selective sync, journal local by default, deletion/export, consent and quiet-hours notifications |
| 9 | Accessibility, atmosphere and release QA | Simplified/high contrast mode, accessible controls, Scripture audio and soundscapes with rights verification, dynamic environments, full offline tests, iPhone installed-PWA and Safari checks |

## Current state
Existing production is an early interactive sample: six screens, four KJV sample passages, local preference/activity storage, basic illustrations and an offline shell. It is not a finished Bible library or complete growth/learning system. Phase 1 and the first approved behavior corrections are starting. Feature acceptance gates above remain open.

## Release checklist for every increment
- Verify expected commit and scope; run typecheck, unit tests and browser regression checks.
- Merge tested routine improvements and publish through the main-branch Pages workflow.
- Verify deployment status and public content when accessible; separately report visual or real-device verification gaps.
- Preserve local data and rollback checkpoint; never publish secrets or make destructive/security-sensitive changes without approval.
