---
tags:
  - work/code
source: https://github.com/vesta-cx/ironqr
stack:
  - TypeScript
  - WebAssembly
description: A QR reader SDK.
created_at: 2026-04-09T00:00
---

ironqr is a QR code reader for the browser, built for codes that have been designed: rounded dots, custom colours, logos, gradients, inverted palettes and perspective. Most web readers assume square black modules on white and break on anything else.

Detection, sampling and decoding are written from scratch with no QR or computer vision libraries, in TypeScript with WebAssembly for the hot paths, and it runs entirely on the client. Format info, error correction and structure all have to check out before it returns a result, so it doesn't decode codes that aren't there.
