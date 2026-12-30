---
title: Textile
tags:
  - work/code
listed: true
created_at: 2026-07-25T00:00
description: "A place for your AI agent to host the Discord bots it writes."
stack:
  - TypeScript
  - SvelteKit
  - Cloudflare Workers
  - Kubernetes
status: Early access
live: "https://textile.cx"
source: "https://github.com/mia-cx/textile"
---

Agents were already able to write Discord bots, but you still had to find a host. On Textile the agent puts the bot online itself.

You connect your agent and tell it what bot you want. It writes the code in plain discord.js, publishes it and turns it on, and you can turn your computer off after that. Textile holds the connection to Discord, and runs the bot's code in a Cloudflare Worker whenever something happens that it listens for.

A bot is made of workflows. A workflow can be a command, a schedule, a webhook, or a couple of those that belong together, and each one is its own Worker, so the rest of the bot stays up when you update one command.

My own leveling bot, Solum, runs on it. If you wanna try it out, sign in with Discord at [textile.cx](https://textile.cx) to get on the early access waitlist. I'm letting people in by hand for now.

Why I built it and what I got wrong on the way is in [[Discord bots should be trivial to run|the post about it]].
