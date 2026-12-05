# Abide design — Rooted

## Approved direction
- Peaceful, natural, uncluttered and readable Scripture interface; warm ivory, forest green, sage, blossom pink and muted gold as the initial palette.
- Garden art: vibrant stylized animated scenery inspired by the owner's reference; cherry-blossom-like tree, river, greenery, seasonal change and diverse fruit. Create original artwork rather than copying the reference.
- Main navigation (Option B): Home, Type, Garden, Memory, Meditate. Garden is the central tab; settings accessible from Home/header. The Home tree also opens Garden.
- One continuous living garden shared across pages, showing the same tree, season, fruit and environment. On Garden render it at full color and strength; on all other pages use a subdued background behind readable content. Use shared scene state and a reusable background layer, not separate independent gardens.
- Use accessible foreground contrast, readable content surfaces, adjustable background visibility and reduced-motion support. Transition smoothly where motion preferences permit. Limit animation workload and support a static fallback.
- Exact default opacity, typography, final artwork, animation implementation and individual page layouts remain open. The prototype is illustrative, not production code.

## Design checkpoint
Primary page layouts and settings are approved below. Preserve direct access to all activities and the guided daily routine.

## Approved Home layout
- Rooted header with Abide wordmark and settings access.
- Prominent tappable garden/tree preview; the shared subdued garden remains behind page content.
- Welcoming Scripture-centered heading.
- Today's Journey card with transcription, memorization and meditation, completion indicators, and a primary resume action.
- Explore Scripture shortcuts for books, topics and plans.
- Persistent Option B bottom navigation.
- Owner approved the original Home proposal; alternatives A–C were explored but not individually selected. Example copy, progress values and exact spacing remain illustrative.

## Approved Scripture typing layout
- Transcribe header with typing preferences; passage selector with KJV reference, verse position and progress indicator.
- Readable Scripture display with character-level feedback and a separate typing input, as in the original proposal. Precise mode requires corrections before advancing; relaxed mode highlights errors without blocking progress.
- Allow book, chapter or passage selection, automatic save/resume, personalized daily goals and distraction-free focus mode. Hide bottom navigation while actively typing where appropriate to preserve mobile keyboard space.
- Keep the shared subdued garden behind readable content. Example passage, progress and exact sizing are illustrative; switching modes should not discard saved progress.

## Approved memorization layout
- Memorize header with preferences access; prominent daily review card with due count and start action.
- Currently learning card showing passage reference, Scripture and learning stages: repetition, missing words, first-letter hints, full recall and mastered; provide resume action.
- Provide mastered-verse count and Add Scripture action. Previously mastered passages return for scheduled review.
- Retain shared subdued garden and Option B navigation. Counts and sample passages are illustrative; review scheduling and mastery criteria remain implementation decisions.

## Approved meditation layout
- Meditate header with private journal and preferences access; prominent readable KJV passage card and passage selector.
- Three selectable experiences: Be still (quiet reflection without mandatory timer), Reflect (foundational and curated passage-specific questions), Journal (optional private thoughts, prayers and observations).
- Provide a completion action without requiring written answers, scores or timed participation. Preserve Scripture as the focus.
- Retain subdued shared garden background and Option B navigation; journal persistence and privacy controls must be implemented and tested separately.

## Approved garden experience
- Owner's latest decision supersedes the earlier gentle-interaction proposal: make Garden peaceful animated scenery, not an interactive exploration experience.
- Prioritize an unobstructed, full-color view of the lifelong tree beside the river, with gently flowing water, drifting petals, swaying grass and seasonal changes.
- Keep Scripture-related fruit and blossoms and tree progression as approved in PRODUCT.md. Interactive fruit hotspots and zoom-based discovery are no longer required.
- Recommended minimal controls: navigation, optional sound and reduced motion. Detailed milestone display, sound implementation and final animation assets remain to be decided.
- Other pages retain the same garden in a subdued background.

## Approved garden personalization
- Users may switch between garden themes/environments to suit their preferred atmosphere.
- Keep the lifelong tree, unlocked fruit/blossoms, milestones and Scripture progress independent of the selected environment; changing themes must not reset progress.
- The selected environment is shared across the full-color Garden page and the subdued background on other pages.
- Design a modular scene/theme system so additional environments can be introduced without rewriting progression. Theme selection belongs in appearance settings; exact launch theme count, artwork, theme names and asset loading strategy remain open.

- Launch with three freely selectable garden themes and expand over time. No milestone or payment required to select launch themes. Specific environments and final assets remain to be approved.

- Approved launch environments: Mountain Refuge (alpine river and mountain valley), Evening Stillness (moonlit river and fireflies), and Golden Meadow (warm open fields and winding river). All three are freely selectable; original artwork and final animation assets remain to be produced. Default environment remains undecided.

## Approved settings layout
- Four expandable categories: Scripture experience (daily goals, translation, typing mode, text size); Appearance & garden (theme, light/dark/system, background visibility, full/reduced animation, nature sounds); Reminders (daily Scripture time, memory reviews, inactivity encouragement, individually optional); Account & privacy (optional registration, backup and sync, export and deletion of personal data, About Abide and biblical foundation).
- Use progressive disclosure, accessible controls, shared subdued garden background and concise labels. Actual functionality and privacy/security safeguards require implementation and testing.

## Design status
Owner approved the settings layout and primary design direction. Proceed to technical architecture; remaining asset, typography, default-theme, detailed growth and implementation decisions are not finalized. No application implementation is implied by this document.
