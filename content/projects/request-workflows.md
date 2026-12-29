---
title: Request workflow systems
description: Purchase and service requests with configurable approval routes, versioned forms and SLA reports.
date: 2026-10-01
kind: client
order: 4
role: Lead Backend Engineer at Qubiko
timeline: 2026
category: Internal business systems
flow: [Request form, Approval route, Department work, SLA report]
stack: [fastapi, python, postgresql, sqlalchemy, redis, celery, docker]
---

## The problem

Purchase and service requests cross several departments. When the route is written into the code, every change in the company's process becomes a development task.

## What I built

- **Configurable routes**, so a process can change without a new release
- **Versioned forms**, so requests already in progress keep the form they started with
- **PostgreSQL row-level security**, so the database itself limits which rows can be read
- **SLA reports** that show where requests get stuck
