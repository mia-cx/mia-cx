---
tags:
  - work/code
listed: true
live: "https://svartz.dev"
source: https://github.com/mia-cx/svartz
stack:
  - SvelteKit
  - TypeScript
description: A SvelteKit rewrite of Quartz.
created_at: 2026-02-28T00:00
---

Svartz publishes Obsidian vaults as websites, a SvelteKit take on Quartz. `npx svartz init` sets up a site, one config can publish several vaults with their own themes and deploy targets, and an existing SvelteKit app can mount a vault inside its own routes.

Unlike Quartz, its plugin pipeline has replaceable transformers and generators, and Markdown stays inert, with `.svx` files for Svelte components. This site runs on it.
