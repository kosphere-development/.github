<p align="center">
  <img src="../../assets/apps/projects-tracker.svg" width="120" alt="Projects Tracker icon">
</p>

<h1 align="center">Projects Tracker</h1>

<p align="center">
  <b>Your whole project portfolio on one timeline.</b><br>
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

Dates live in one spreadsheet, teams in another, environment links somewhere in a wiki. Projects Tracker brings them into one place: who works on what, which stage each project is in, what starts or ends in the next days, and where every environment lives.

## What it does

### 📅 Timeline
Every project is a row and every stage a coloured bar on a shared calendar. Zoom by month, quarter or year, drag a bar to change its dates, and filter by stage type or person. "Next 14 days" lists what starts or ends soon.

### 📊 Projects at a glance
Four counters (total, active, starting soon, ending soon) filter the project table with one click. Each row shows the leads, the current stage and the next one.

### 📁 Project page
Description, its own timeline, stages with comments, the team by role and environments with every link: Grafana, Azure, GitHub, CI, designs, runbooks. A stage can have its own team.

### 📝 Notes
A strip of days shows how busy each day is. Notes link to a person and a project, and ticket keys like `ATLAS-131` become Jira links. Personal notes can live in a private repository of your own.

### 🔎 People and search
A person's page shows their roles, projects and contacts. One search box finds projects, people and links.

### 📱 On your phone
The whole app works on small screens: the menu becomes a drawer, the timeline scrolls with a finger.

## Your data stays yours

All data is plain YAML in a repository you own. The app reads it and commits changes straight from the browser, so every save is a commit with full history. Access comes from your GitHub permissions, with no separate accounts. Your token is stored only in your browser and sent only to `api.github.com`.

```
tracker.yaml          # settings
stage-types.yaml      # stage types
roles.yaml            # roles
people.yaml           # people
projects/<id>.yaml    # one file per project
notes/<YYYY-MM>.yaml  # notes by month
```

A typo in a file won't break the tracker: it reads as much as is safe, shows what is wrong, and can fix formatting with one commit.

## This folder

| Path | What it is |
|---|---|
| `index.html` | The product page, served at [kosphere.com/apps/projects-tracker/](https://kosphere.com/apps/projects-tracker/) |
| `i18n.js` | The UA/EN switcher. The page is written in Ukrainian, English is in `window.I18N_EN` |
| `images/` | Screenshots used on the page |

---

<p align="center"><sub>Made by <a href="https://kosphere.com">koSphere</a></sub></p>
