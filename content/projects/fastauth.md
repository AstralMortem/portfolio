---
title: fastapi-fastauth
description: "Ready-to-use authentication for FastAPI: tokens, roles, OAuth2 and two-factor login."
date: 2026-12-29
preview: /images/projects/fastauth/preview.png
kind: opensource
order: 10
color: "#00796b"
ink: light
stack: [fastapi, python, sqlalchemy, redis, pytest]
repoUrl: https://github.com/AstralMortem/fastapi-fastauth
docUrl: https://astralmortem.github.io/fastapi-fastauth/
category: Open-source library
timeline: December 2024 – present
result: 10 releases, 125 tests, 90% coverage.
flow: [Request, Read token, Load user, Check role, Your endpoint]
---

## What it does

Most FastAPI projects need sign-in, tokens and roles before anything else. fastapi-fastauth provides them ready to use, and lets you replace the parts that differ in your project.

```bash
pip install fastapi-fastauth
```

- **Tokens** stored as JWT, in Redis or in the database
- **Detection of stolen refresh tokens**
- **Two-factor login**
- **Role-based access control** for endpoints
- **OAuth2** sign-in with external providers

## Version 2

Version 2 has a new, simpler API. Tables and passwords from version 1 keep working, and there is a [migration guide](https://astralmortem.github.io/fastapi-fastauth/guide/migration/). Version 1 still gets security fixes.
