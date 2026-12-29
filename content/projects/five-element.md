---
title: 5 Element
description: Backend for a fitness club's mobile app, covering memberships, class bookings, payments and notifications.
date: 2026-12-01
kind: client
order: 1
role: Lead Backend Engineer at Qubiko
timeline: 2026 to present
category: Mobile app backend
flow: [SMS sign-in, Membership, Class booking, Deposit payment, Push reminder]
stack: [fastapi, python, postgresql, sqlalchemy, redis, celery, docker]
---

## The problem

The club already ran on an Oracle system that holds its members, schedules and bills. The mobile app had to work on top of that system.

## What I built

I led backend development of the service between the app and the club's system.

- **Sign-in without passwords**, using one-time SMS codes
- **Memberships and class bookings**, read from and written to the Oracle system
- **Deposit payments** from the app
- **Push and SMS notifications**

## How it fits together

The club's Oracle system stays the source of truth. The FastAPI service exposes it to the app and keeps only the app's own data in PostgreSQL. Slow work, such as sending notifications, runs in Celery workers, so the app does not wait for it.
