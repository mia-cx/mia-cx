---
description: "Agents were already able to write Discord bots, but you still had to find a host. So I built one the agent can deploy to by itself."
tags:
  - post
created_at: 2026-12-30T00:00
slug: trivial-to-run
---

My first commit to my GitOps repo for [Honeybot](https://github.com/mia-cx/honeybot) was to put it online, and [my second](https://github.com/mia-cx/yggdrasil-spec/commit/22ee60720f5d6347a66afa9c39d8f0a48a5c1c7b) was to take it offline.

I had to swap out the bot token, so the third was to put it back online again. I made [six commits that day](https://github.com/mia-cx/yggdrasil-spec/commits/main/argocd/honeybot), and that's *just* to my GitOps repo. The part of Honeybot that actually catches scammers lives in a different repo entirely.

Between Honeybot, Prod and Patch, I got pretty sick of just setting up my bots on my k3s and then dealing with GitOps. And I already had somewhere to host them.

Agents were able to write discord.js but you still had to find a host.

And I mean, why do Discord bots exist? To enhance your experience on Discord. Discord bots should be trivial to run.

So I built Textile. You ask your agent for a leveling bot or whatever, and this way the agent can throw it up on Textile itself.

Which is kinda funny, cause if you look at [my first plan for Textile](https://github.com/mia-cx/textile/blob/282ae2176f9153e1e0cfea8bc3879613c3de06eb/PLAN.md#L3) back in July, you'd have had to find somewhere to host *Textile*.

## What does that actually involve?

I actually have a leveling bot in my Discord server. It's called Solum, it gives people XP for chatting and it runs on Textile. Say you wanna make one for your own server.

You still have to make the bot in Discord's developer portal, invite it to your server and save its token in a file on your computer. Your agent's MCP client sends it along with every request to Textile, and Textile keeps an encrypted copy. The bot's code never gets to see it. (Having you hand it over once so you can get rid of the copy on your computer is [next](https://github.com/mia-cx/textile/issues/128).)

Once that's set up, you can ask your agent to write the code that gives people XP for sending messages, and it can [publish that code and turn it on](https://textile.cx/docs/workflows/) in two tool calls.

You can turn your computer off now.

My original idea was to run the code your agent wrote in Docker containers. Textile is still self hostable if someone has a cluster and Cloudflare Workers (or Miniflare), but the Workers ecosystem is perfect for this application.

I mean, what does your leveling bot actually do in between two messages? Pretty much the only thing you need to keep running is the connection to Discord. So I keep that open for you, and whenever someone sends a message, Textile runs your code in a Worker.

It's plain discord.js, cause agents already know how to write that. You can actually call `client.login()` and [it does pretty much nothing](https://github.com/mia-cx/textile/blob/93027871b01161abdb778dae10be3112b68d8d3b/packages/isolate/runtime/shim.js#L129-L164), you're already logged in.

What you *can't* do is keep everyone's XP in a variable, cause by the time you send your second message the bot's already forgotten about the first. So your agent can give the bot [its own D1 database](https://github.com/mia-cx/textile/blob/93027871b01161abdb778dae10be3112b68d8d3b/apps/docs/content/workflows.md#L584-L590) to keep track of everyone's XP in stead.

## How do you update it?

Say you add a leaderboard command, and then you wanna change how it looks. Why would the bot have to stop giving people XP for that?

If you wrote the whole thing in one program, which is probably how you'd write a discord.js bot, you'd have to restart that program to see your changes. And your connection to Discord happens to be in there too.

On Textile you can put the code that gives people XP in one workflow and the leaderboard in another. They both have access to the same database, and the bot doesn't go down when you wanna update one command cause each workflow is its own Worker. (It does have to [reconnect](https://textile.cx/docs/workflows/) if you change which Gateway intents it needs.)

HOWEVER, I did manage to make it possible to break the leaderboard by failing to upload a change to it.

[I had the order wrong](https://github.com/mia-cx/textile/issues/208). Textile would switch to the new version and *then* upload it, so if the upload failed it would try to run a Worker that didn't exist. It uploads the Worker first now, and switches over in one go once that's done. If the upload fails your old leaderboard still works, and if it succeeds and you liked the old one better, your agent can just enable that version again.

## What if a bunch of other servers want your bot?

At some point Discord is gonna tell you to split your connection up into several (sharding). And you could have your agent go back and add sharding to your bot, discord.js has tools for that, but the part of your bot that needs sharding is the part I'm running *anyway*.

So whenever your bot comes online, Textile asks Discord [how many shards it needs](https://github.com/mia-cx/textile/issues/28) and [spreads them over my servers](https://github.com/mia-cx/textile/issues/30). There are two of those at the moment, which I scale by hand. Your code scales by itself on Cloudflare.

Every bot on Textile still fits in one shard, so I've only tested sharding against a fake Discord.

So why would I run Solum on Textile when I have a cluster *anyway*?

For me it's the ease of deployment. It's incredibly trivial. You can ask your agent to change how the leaderboard looks and then go look at it in Discord.

If you wanna try it out, sign in with Discord at [textile.cx](https://textile.cx) to get on the early access waitlist. I'm letting people in by hand for now.
