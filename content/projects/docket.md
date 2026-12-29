---
title: Docket
description: Multi-tenant SaaS where each company designs its own forms, departments and approval workflows without code.
date: 2026-12-29
kind: product
order: 6
timeline: Nov 2026 to present
category: SaaS product
flow: [Form builder, Workflow graph, Route rules, Automations, Audit log]
stack: [fastapi, python, postgresql, sqlalchemy, redis, celery, rabbitmq, nuxtjs, langchain]
---

## What it does

Companies configure their own departments, request types, forms and workflows. One engine then runs every request through that configuration, so a new process needs no code change.

## How it is built

- **Tenant isolation in the database.** PostgreSQL row-level security separates companies, in addition to the checks in the application.
- **Published versions never change.** Running requests stay on the workflow version they started with, and can be migrated on purpose.
- **Clean architecture with CQRS.** Business rules do not depend on the web framework or the database.
- **AI assist.** Fills a form from an uploaded document and writes a short brief of a request. Each company can switch it off.

The source code is private. I am happy to walk through the architecture on a call.
