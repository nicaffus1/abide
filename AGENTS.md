# AI development rules
Read README.md and the project documents before changing code.
- Keep main deployable. Use scoped PRs; owner has explicitly authorized merging and publishing tested routine improvements automatically. Require explicit approval for destructive changes, security-sensitive changes or major deviations from the approved vision.
- Use one scoped branch and pull request per feature or fix. Revise the same branch until tests pass and scope is satisfied.
- Before significant changes, explain affected features, dependencies, test plan and rollback approach. Ask the owner only for material product decisions or risky changes.
- Reuse shared components and design tokens; avoid unrelated changes and unnecessary dependencies.
- Keep features modular. Test new behavior and regressions; report actual results and untested areas.
- Use the permanent GitHub Pages URL for routine review; never claim a preview, deployment or test exists unless verified.
- Update project documents with approved decisions. Summarize changes, risks, tests, and rollback in every PR.
- Never commit secrets, expose private user data, or perform destructive database changes without explicit approval and a recovery plan.
- Prefer reverting targeted changes over rewriting history; investigate dependencies before undoing an older merge.
- Keep implementation simple and accessible, mobile-first, with real iPhone testing before release.

## Owner communication and approval
- Default to short, plain-language summaries: what changed, actual test status, material risks or blockers, and recommended next action.
- Present one meaningful decision at a time, with simple approve/discuss/view-details options when supported. Keep technical detail available on request.
- Use at most one preview link for routine visual review; give a direct, short test instruction. Do not require reading code or navigating multiple links for routine approval.
- Handle routine technical decisions autonomously within approved scope. Group related decisions when that reduces fatigue without hiding material risks.
- Follow the standing explicit approval for routine tested releases; never infer approval for exceptional risks from fatigue or silence. If testing is incomplete or risk is significant, say so plainly and recommend the safer next step. Do not sacrifice safeguards to accelerate deployment.

- Read docs/APPROVED-DESIGN.md as the latest authoritative product specification; supersede conflicting older proposals. Follow ROADMAP.md.
