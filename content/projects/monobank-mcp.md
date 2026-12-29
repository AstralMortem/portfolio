---
title: monobank-mcp
description: Connects AI assistants to a monobank account and to the bank's official documents.
date: 2026-12-28
kind: product
order: 7
color: "#141414"
ink: light
stack: [python, mcp servers, rag and vector search, sqlite, docker]
repoUrl: https://github.com/AstralMortem/monobank-mcp
category: AI integration
timeline: December 2026
result: 10 tools for the bank API, plus search by meaning.
flow: [AI assistant, MCP server, monobank API, Answer]
---

## What it does

An MCP server for the monobank personal API. An assistant such as Claude can read balances and statements, check exchange rates and prepare a payment. It has 10 tools.

## Built with care for money

- Payments created by the assistant must be **confirmed by the owner in the monobank app**
- Every client needs a bearer token, and the server listens only on localhost by default
- Questions about fees and limits are answered from the bank's **current official documents**, with the page and section to cite

## Measuring the search

Word search misses questions that use different words from the document. I added search by meaning and combined the two, then checked it on 40 questions with known answers. The correct passage now comes first for 24 of them, up from 20.
