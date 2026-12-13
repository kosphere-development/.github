<!-- Company compliance copy. Edit company/compliance/rules/commits.md in the company repo, then run scripts/sync-compliance.py. -->
# Commits

The company rule for every commit, in every koSphere repository (this one, the apps, the tracker, the site).

- **Subject: `<role> - <type> - <what>`**, for example `ios-designer - fix - app icon glow no longer cut into a rectangle`.
  - **Role:** who did the work: `ios-developer`, `ios-designer`, `ios-qa`, `ios-security-tester`, `app-store`, `app-product`, `marketing`, `sales`, `smm`, `web-developer`, `web-qa`, `web-security-tester`, or `main` for the main session. In an app session it is the role the session works as, usually `ios-developer`.
  - **Type:** `feat` (new for the user), `fix` (a bug), `design` (pictures, icon, mock-ups, store artwork), `docs`, `test`, `refactor`, `chore` (no visible change), `build` (version or build number), `merge` (a branch merged into `main`, then the branch name: `ios-developer - merge - feature/x: what the user gets`).
  - **What:** what the user gets or what changed, in English.
- **Body:** every commit message explains itself: the subject, a blank line, then 1–5 lines saying why the change was made and what it affects (files, behaviour, anything the reader must know). A subject-only commit is not allowed, except for a version bump.
- **No Claude attribution:** no `Co-Authored-By: Claude …` trailer, no "Generated with Claude Code" line and no Claude session link in commit messages or pull request descriptions.
- **Commit only your own files:** `git commit -- <paths>`, never `git commit -a` or `git add -A` in a shared checkout: other sessions work in the same folder.
- **Never** a password, API key, token or a lead's personal data in a file or a commit.
- **History:** older commits keep the old `feat:`/`chore:` form; never rewrite pushed history.
