---
title: Caelestis
tags:
  - work/code
listed: true
featured: true
created_at: 2026-08-02T00:00
description: "A Wplace overlay with a shared template server and a progress dashboard, for groups who paint together."
stack:
  - TypeScript
  - Svelte
  - WebGL
live: "https://caelest.is"
source: "https://github.com/mia-riezebos/Caelestis"
---

Wplace is a map of the world that anyone can paint on, one pixel at a time. My alliance (a group of painters) is painting every room from the game Celeste on it.

Anything that big needs a template: a picture laid over the map that shows which colour goes where. Ours were a folder of images on GitHub, one for each room, and I had to point every new person to it. The overlays that existed were slow, too.

![[caelestis-overlay.webp|A pixel-art moon on the map: small squares mark pixels still to paint, magenta crosses mark wrong colours]]

So in August 2026 I started Caelestis, a browser overlay with a shared template server. When we change a room on the server, everyone gets the new one, already in its place on the map. I designed and built it myself, and it grew a dashboard that shows how much is left, how fast it's going and what each painter did.

![[caelestis-dashboard.webp|The Caelestis dashboard for one artwork: 68% complete, a map of the painting, and a chart of progress and pace]]

The main choice was where to draw. Other overlays paint the template into Wplace's own map images, and have to do it again every time those reload. I gave the template its own layer inside the map in stead, so you can change how it looks without making new images. The catch is that it depends on how Wplace draws its map, and if they swap map libraries, that part is mine to redo.

The technical side is in [[Why I felt the need to build yet another fucking wplace overlay mod|the post about why I built it]].
