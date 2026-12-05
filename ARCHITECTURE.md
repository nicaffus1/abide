# Architecture
Current repository: clean starting point, per README. Intended hosting: GitHub Pages. Firebase and Cloudflare are candidate services to integrate only as requirements justify.
Planned workflow: main for production; scoped branches and PRs for changes; automated tests and isolated previews before merge. Actual hosting, branch protection, preview configuration and testing are not yet verified or configured by this setup.
Keep domain features separate from shared UI and persistence. Avoid secrets in client code. Plan backwards-compatible data changes and backups when persistent data is introduced.
