---
title: monobank-mcp
description: Connects AI assistants to a monobank account, for balances, statements, payments and the bank's official rules.
date: 2026-12-25
kind: product
order: 8
timeline: December 2026
category: AI integration
flow: [AI assistant, MCP server, monobank API, Answer]
stack: [python, mcp servers, sqlite, docker]
repoUrl: https://github.com/AstralMortem/monobank-mcp
---

## What it does

An MCP server for the monobank personal API. An assistant such as Claude can read balances and statements, check exchange rates and prepare a payment.

## Built with care for money

- Payments created by the assistant must be **confirmed by the owner in the monobank app**
- Every client needs a bearer token, and the server listens only on localhost by default
- Questions about fees and limits are answered from the bank's **current official documents**. The server checks which version is in force on every call.
