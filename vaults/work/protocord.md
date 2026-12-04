---
tags:
  - work/code
source: "https://github.com/mia-cx/protocord"
stack:
  - TypeScript
description: A Discord bot command handler with a mental model as an AI agent harness. Prod and Patch are built on it.
created_at: 2026-07-06T00:00
---

Protocord is a TypeScript action runtime and trigger framework for discord.js. An app defines its actions, and Protocord handles parsing, availability, authorisation, execution and presentation across slash commands, context menus and text commands.

Separate packages add settings screens built on Components v2 and permission checks stored in SQLite. It was extracted from [[Prod]], and [[Patch]] runs on it too.
