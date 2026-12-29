---
title: AI document processing
description: "Turns PDF specifications into quotes: Claude extracts the tables, and a matching engine finds the products."
date: 2026-12-28
kind: client
order: 2
color: "#f5c400"
ink: dark
demo: match
stack: [claude api, structured outputs, fastapi, python, postgresql, sqlalchemy, celery, redis, aws s3, docker]
category: AI automation, SaaS
timeline: July – December 2026
role: Lead Backend Engineer at Qubiko
result: 300 rows matched against 35,000 products in about 2 minutes.
flow: [PDF upload, LLM extraction, Catalog matching, Human review, Quote]
---

## The problem

Quoting from a specification means reading a long PDF, finding every requested item, looking each one up in a supplier catalog and typing the result into a quote.

## What I built

1. **Extract.** Claude finds the tables in the PDF, sorts them by type and returns structured rows. Every reply is validated before it is saved.
2. **Match.** A rule-based engine ranks the catalog products for each row and writes down why it chose or rejected them.
3. **Review and quote.** A person checks the matches, and the system generates the quote.

A row takes 0.7 seconds or less in 95% of cases.

## Keeping an LLM reliable

- **One failure stays small.** A refusal, a rate limit or a cut-off reply fails one table, not the whole document.
- **Prompts are versioned** for each company, so a change can be traced and undone.
- **Costs are visible.** Tokens and cost are recorded for every run.
- **Retries are safe.** PostgreSQL allows only one active run per document, and stuck runs are closed automatically.

## From one client to many

It started as PantherAI, a quoting tool for lighting suppliers that is in client use. I then built a multi-tenant service on the same idea, where each company's data stays separate.
