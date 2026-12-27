---
tags:
  - work/code
listed: true
featured: true
created_at: 2026-05-06T00:00
description: "An image studio for dithering, in your browser."
stack:
  - TypeScript
  - Svelte
  - Rust
  - WebAssembly
  - WebGPU
live: "https://ditherette.mia.cx"
source: "https://github.com/mia-cx/ditherette"
---

I built Ditherette to make templates for Wplace, a shared pixel canvas with 31 free colours and 32 more you have to unlock. Pick the ones you own and it dithers with exactly those. Outside Wplace, it works with any palette you give it.

![[ditherette-original.webp|Abstract artwork of glowing pink and yellow curves on dark purple, with smooth gradients]]

![[ditherette-dithered.webp|The same artwork as pixel art, its gradients rebuilt from dots in a fixed set of colours]]

That's part of [[014.Wraith|Wraith]], one of my artworks, at 240 × 160 pixels in Wplace's colours with Floyd–Steinberg.

It converts whole folders too, for projects like [[Caelestis|my alliance's map of Celeste]], with one template per room.

![[ditherette-editor.webp|The Ditherette editor, with the original beside its dithered output and panels for the algorithm and palette]]

The image processing is written in Rust and compiled to WebAssembly, with a WebGPU version beside it. It's on npm as [ditherette](https://www.npmjs.com/package/ditherette), and Caelestis uses it for its own template studio.

The plan is to grow it into a full image editor that mixes vector and raster.
