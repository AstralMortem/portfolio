---
title: LLM document processing
description: Turns PDF specifications into structured data, matches each row to a product catalog and prepares a quote.
date: 2026-11-01
kind: client
order: 3
role: Lead Backend Engineer at Qubiko
timeline: 2026 to present
category: AI automation, SaaS
flow: [PDF upload, LLM extraction, Catalog matching, Human review, Quote]
stack: [claude api, fastapi, python, postgresql, sqlalchemy, celery, redis, aws s3, docker]
---

## The problem

Quoting from a specification means reading a long PDF, finding every requested item, looking each one up in a supplier catalog and typing the result into a quote.

## What I built

A pipeline that does the reading and the lookup, and leaves the decision to a person.

1. **Extract.** Anthropic Claude reads the PDF and returns structured rows.
2. **Match.** Every row is compared with the product catalog.
3. **Review and quote.** A person checks the matches, and the system generates the quote.

## From one client to many

It started as PantherAI, a tool for a single client. I then scaled the idea into a multi-tenant SaaS, where many companies use one platform and each company's data stays separate.
