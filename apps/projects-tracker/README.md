<p align="center">
  <img src="../../assets/apps/projects-tracker.svg" width="120" alt="Projects Tracker icon">
</p>

<h1 align="center">Projects Tracker</h1>

<p align="center">
  <b>Your whole project portfolio on one timeline, with your team and your AI agents.</b><br>
  No server, no database: your data lives in your own GitHub repository.
</p>

<p align="center">
  🌐 Web · works on phones &nbsp;|&nbsp; 🇬🇧 English · 🇺🇦 Українська
</p>

<p align="center">
  <a href="https://kosphere.com/apps/projects-tracker/"><b>Website</b></a> ·
  <a href="https://tracker.kosphere.com/"><b>Live demo</b></a> ·
  <a href="https://github.com/kosphere-development/projects_tracker_demo">Demo data</a>
</p>

<p align="center">
  <img src="images/01-timeline.jpg" width="720" alt="Projects Tracker timeline: every project is a row, every stage a coloured bar">
</p>

---

Dates live in one spreadsheet, teams in another, environment links somewhere in a wiki, and nobody knows what the AI agents are doing. Projects Tracker brings it into one place: who works on what, which stage each project is in, what needs attention today, what every agent is doing, and where every environment lives.

## What it does

### 🚩 Red Flag
The first page shows what needs attention today: stages past their end that are not completed, blocked steps, dates
awaiting approval, AI agents that failed or wait for your answer, and open notes from past days.

### 📅 Timeline
Every project is a row and every stage a coloured bar on a shared calendar. Zoom by week, month, quarter or year,
hide completed or planned stages, drag a bar to change its dates, and filter by stage, status or person.
Overlapping stages of one type fold into one bar.

### 📊 Projects at a glance
Four counters (total, active, starting soon, ending soon) filter the project table with one click. Each row shows
the leads, the current stage and the next one.

### 📁 Project page
Its own timeline, stages with their tasks, activity plans, questions from your notes and the project's AI agents on
one side; the team by role, environments and link sections on the other. **Customize layout** moves, resizes and
hides the blocks; the layout is yours and follows you through your notes repository.

### 🌙 Activity plans
A release night or a cutover, minute by minute: steps with times, owners and statuses, parallel lanes, a live time
line during the event, and *Move plan* to shift the whole night at once.

### 🤖 AI agents
Claude, Copilot or any agent reports its state with a small script: working, waiting for you, failed, stopped or
done, with the task and how it ended (**Result**). The Agents page shows one card per agent and project, today's
changes, and the agents of your work repositories, where **Install** adds the skill in one click. The Scrum Master
bot opens an issue when an agent is stuck or failed.

### 📝 Notes
A strip of days shows how busy each day is. Notes link to a person and a project, and ticket keys like `ATLAS-131`
become Jira links. Personal notes can live in a private repository of your own.

### 🔎 Members and search
Members is a table with role, team, email and phone, filtered by role, project or team. One search box finds
projects, people and links.

### 📱 On your phone
The whole app works on small screens: the menu becomes a drawer, the timeline scrolls with a finger.

## Your data stays yours

All data is plain YAML in a repository you own. The app reads it and commits changes straight from the browser, so
every save is a commit with full history. Access comes from your GitHub permissions, with no separate accounts. Your
token is stored only in your browser and sent only to `api.github.com`.

```
config/                   # settings, roles, teams, statuses
projects/<id>.yaml        # one file per project
activities/<plan>.yaml    # activity plans
notes/<YYYY-MM>.yaml      # notes by month
agents/<role>.yaml        # state of the AI agents
README-TRACKER.md         # what every file is
```

A typo in a file won't break the tracker: it reads as much as is safe, shows what is wrong, and can fix formatting
with one commit.

## This folder

| Path | What it is |
|---|---|
| `index.html` | The product page, served at [kosphere.com/apps/projects-tracker/](https://kosphere.com/apps/projects-tracker/) |
| `i18n.js` | The UA/EN switcher. The page is written in Ukrainian, English is in `window.I18N_EN` |
| `images/` | Screenshots used on the page |

---

<p align="center"><sub>Made by <a href="https://kosphere.com">koSphere</a></sub></p>
