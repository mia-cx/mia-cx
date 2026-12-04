---
tags:
  - work/code
source: https://github.com/mia-cx/prod
stack:
  - TypeScript
  - SQLite
description: A Discord ticketing bot built on protocord.
created_at: 2026-07-15T00:00
---

Prod is a Discord ticketing bot for support teams, designed around the Poke community's support workflow. Members open a private ticket thread with `/issue`, `/report` or `/debugshare`, and an AI gathers the details until triage is done or staff take over.

Staff get labels, internal summaries, queues and tickets with several assignees, and the AI suggests who to assign without assigning anyone itself. Guilds bring their own OpenRouter key, stored encrypted. [[protocord]] started life inside Prod.
