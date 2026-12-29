---
title: fastapi-fastauth
description: Authentication and authorization for FastAPI with JWT, Redis or database tokens, roles and OAuth2.
date: 2026-12-29
preview: /images/projects/fastauth/preview.png
kind: opensource
order: 10
timeline: 2025 to present
category: Open-source library
flow: [Request, Read token, Load user, Check role, Your endpoint]
stack: [fastapi, python, sqlalchemy, redis]
repoUrl: https://github.com/AstralMortem/fastapi-fastauth
docUrl: https://astralmortem.github.io/fastapi-fastauth/
---

## What it does

Most FastAPI projects need sign-in, tokens and roles before anything else. fastapi-fastauth provides them ready to use, and lets you replace the parts that differ in your project.

```bash
pip install fastapi-fastauth
```

- **Tokens** stored as JWT, in Redis or in the database
- **Role-based access control** for endpoints
- **OAuth2** sign-in with external providers
- **Ready-made routes** for the authentication endpoints

## Version 2

Version 2 has a new, simpler API. Tables and passwords from version 1 keep working, and there is a [migration guide](https://astralmortem.github.io/fastapi-fastauth/guide/migration/). Version 1 still gets security fixes.
