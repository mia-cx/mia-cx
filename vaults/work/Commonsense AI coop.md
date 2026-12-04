---
tags:
  - work/code
title: "Commonsense AI · coop"
source: https://github.com/commonsense-ai/coop
live: https://huggingface.co/commonsense-ai/tinystories-15m
stack:
  - Python
description: A small language model pretrained cooperatively by volunteers.
created_at: 2026-07-27T00:00
---

coop pretrains a small language model on volunteers' computers, with no server and no funding: just donated consumer hardware and the free tiers of Hugging Face and GitHub Actions.

Volunteers train the current checkpoint locally and submit the difference as a pull request to a Hugging Face dataset, and a scheduled GitHub Actions job averages the submissions into the next checkpoint and credits everyone in a ledger. The first stage, a 15M-parameter model trained on TinyStories, is done, and the second is pretraining about 145M parameters on FineWeb-Edu.
