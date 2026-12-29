---
title: Docket
description: SaaS where each company designs its own forms, departments and approval workflows without code.
date: 2026-12-29
kind: product
order: 5
color: "#1e3a5f"
ink: light
preview: /images/projects/docket/overview.webp
demoData: true
gallery: [/images/projects/docket/requests.webp, /images/projects/docket/request.webp, /images/projects/docket/workflow.webp, /images/projects/docket/form.webp]
stack: [fastapi, python, langchain, langfuse, postgresql, sqlalchemy, redis, celery, rabbitmq, nuxtjs]
category: SaaS product
timeline: November 2026 – present
result: 1,000+ automated tests.
flow: [Form builder, Workflow, Route rules, Automations, Audit log]
---

## What it does

Companies set up their own departments, request types, forms and workflows. One engine then runs every request through that setup, so a new process needs no code change.

## How it is built

- **Companies are separated in the database.** PostgreSQL row-level security backs up the checks in the application.
- **Published versions never change.** Running requests stay on the workflow they started with, and can be moved on purpose.
- **AI that helps with forms.** LangChain fills a form from an uploaded document and writes a short brief of a request. There are safeguards against instructions hidden in documents, Langfuse records every call, and each company can switch AI off.

The source code is private. I am happy to walk through the architecture on a call.
