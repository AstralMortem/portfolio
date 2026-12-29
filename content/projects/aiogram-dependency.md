---
title: aiogram-dependency
description: FastAPI-style dependency injection for Telegram bots built with aiogram.
date: 2026-10-24
kind: opensource
order: 11
color: "#8fd6f7"
ink: dark
stack: [python, aiogram, fastapi, pytest]
repoUrl: https://github.com/AstralMortem/aiogram-dependency
docUrl: https://pypi.org/project/aiogram-dependency/
category: Open-source library
timeline: 2025 – present
result: 99% test coverage.
flow: [Telegram update, Resolve dependencies, Handler, Cleanup]
---

## What it does

It brings the familiar `Depends()` marker to aiogram handlers, so a bot can share database sessions and services without global variables.

```bash
pip install aiogram-dependency
```

- Singleton, request and transient scopes
- Nested dependencies, with a clear error for circular ones
- `yield` dependencies are closed after the handler and see its exceptions
- Synchronous dependencies run in a worker thread, so they do not block the bot
- Existing FastAPI dependencies can be reused
