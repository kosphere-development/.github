---
name: status-report
description: Use at the start of every task, whenever you block on the owner, when you queue or pause, and at the end of every task, to report your own state to the koSphere Projects Tracker (tracker.kosphere.com › Agents) with scripts/tracker.py agent. Also when you launch a subagent tester: you report for it.
---

# status-report — tell the tracker what you are doing

The owner reads the **Agents** page of https://tracker.kosphere.com/ instead of asking. A GitHub Actions watcher checks it every hour and opens an issue for any agent that went silent or failed. So every agent reports its own state, and nobody else can do it for you.

## Where it goes

| What       | Where                                                                                                                                                                                                                    |
|------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Your state | your agent file `agents/<name>-<project>.yaml` (the name: see «Your name») in the private tracker data repo; `python3 $T where` prints which repo and where its clone is (the name lives only in `company/tracker.json`) |
| How        | only through the CLI below: it clones into `tracker-data/` next to the company repo, resets to origin/main, writes, commits `main - docs - tracker: agent <name> → <state>` and pushes to **main**, retrying once        |
| Never      | edit those YAML files by hand, push elsewhere, or touch `projects/`, `config/` or `notes/` (stages, tasks and notes belong to the main session)                                                                          |

Run from any folder:

```bash
T="$(cat ~/.config/kosphere/company)/scripts/tracker.py"
```

`~/.config/kosphere/company` holds the path of the company repo on this computer; `scripts/workspace.sh` (and `scripts/preflight.sh`) writes it. If it is missing, run `scripts/preflight.sh --fix` in the company repo, or tell the main session. Never copy `tracker.py` into another repository: there is one copy.

It commits only when something changed; a repeat prints `no change`.

## When and what

| Moment                                                        | Command                                                                                             |
|---------------------------------------------------------------|-----------------------------------------------------------------------------------------------------|
| You start a task                                              | `python3 $T agent <name> working --project <ks-id or short> --task "<one line>" --expect <minutes>` |
| A long task is still healthy past half its time               | the same `working` line again with a new `--task` detail (refreshes the clock)                      |
| You need the owner's decision                                 | `python3 $T agent <name> waiting_for_owner --question "<what he must decide>"`                      |
| You are queued or paused, waiting for a slot or another agent | `python3 $T agent <name> idle --task "<what you wait for>"` — never leave a queued agent `working`  |
| You finish                                                    | `python3 $T agent <name> done --report <repo path or link>`                                         |
| Something broke and you stop                                  | `python3 $T agent <name> failed --task "<what failed>" --report <path>`                             |

`--expect` is how long you may stay silent before you show as **STUCK** (default 60). Be realistic: full test run 120, a tester 90, a quick fix 30.

## Your name

Your name is your **file in `agents/`**, and the first report creates it.

- **A role session:** the role, e.g. `app-store`, `ios-designer` → `agents/app-store.yaml`. iOS developer work is always per app: `ios-developer-<project>`.
- **A role assigned to one project** (a session titled «iOS developer · Vocabulary», or a tester for one app): `<role>-<project>`, e.g. `ios-developer-vocabulary`, `ios-qa-jarfill`, `web-ui-tester-tracker`. The main session gives this name in your brief. Short project names work (`ios-qa-dc` is written as `ios-qa-debit-credit`). Such a file reports only its own project.
- **A subagent** also passes `--parent <the file name of the session that launched it>`.
- **Projects:** `countdown`, `vocabulary`, `dc`, `jarfill`, `dayfill`, `billclock`, `saylist`, `tracker`, `company` (or `ks-<id>`).

## Your session (Open session)

The session id is written into each history line of the agent's file (two sessions can work for one file, e.g. two `ios-developer-debit-credit`); the tracker's «Open session» button opens the session of the newest line. Whoever starts a session writes it once, in the first report; later reports keep it until another `--session` is given:

```bash
python3 $T agent <name> idle --session local_<id> --task "<brief>"
```

The main session does this when it starts a role session, because `start_session` returns the id. A session that knows its own id may pass `--session` itself. Subagents have no session; `--parent` opens the parent's.

## Subagents and agents without a shell

ios-ui-tester, web-ui-tester, sales and copy-checker have no Bash. The session that launches any subagent reports for it: `working … --parent <you>` before the launch, `done`/`failed --report …` after. Subagents that do have Bash report themselves, with `--parent`.

## Check

`python3 $T agents` lists every agent, alerts first. The Agents page re-reads every 10 minutes; its «Open session» button uses the session of the newest history line.

## Rules that still apply

- Report status changes to the main session as well; this does not replace that.
- Never put a token, password or personal data in a `--task`, `--question` or `--report`.
- Source of this skill: `company/compliance/skills/status-report/` in kosphere_development. Copies are made by `scripts/sync-compliance.py`; edit the source, then run it.
