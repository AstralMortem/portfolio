---
title: Procurement system
description: Takes every purchase request through procurement, legal and accounting, on a route the company sets up itself.
date: 2026-12-26
kind: client
order: 3
color: "#cfc8ff"
ink: dark
preview: /images/projects/procurement/board.webp
demoData: true
gallery: [/images/projects/procurement/board.webp, /images/projects/procurement/request.webp]
stack: [fastapi, python, postgresql, sqlalchemy, redis, celery, docker]
category: Internal business system
timeline: July – December 2026
role: Lead Backend Engineer at Qubiko
result: In client use. A new approval route needs no release.
flow: [Request, Procurement, Legal, Accounting, Receipt]
---

## The problem

A purchase crosses several departments. When the route is written into the code, every change in the company's process becomes a development task. When it lives in chats, nobody knows where a request is.

## What I built

- **Routes set up by an administrator**, separately for each department
- **A board by stage** that shows where each request is and how long it has been there
- **Notifications that match the data.** They are saved in the same transaction as the change and sent afterwards, so a failed step never sends a message and a crash does not lose one.
- **A history of every request**, with comments, tasks, files and payments
