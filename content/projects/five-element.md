---
title: 5 Element
description: "Backend for a large Kyiv fitness club's mobile app: memberships, class bookings, payments and notifications."
date: 2026-12-27
kind: client
order: 1
color: "#0a3f9e"
ink: light
demo: load
preview: /images/projects/five-element/cover.webp
designScreens: true
gallery: [/images/projects/five-element/schedule.webp, /images/projects/five-element/class.webp, /images/projects/five-element/court.webp, /images/projects/five-element/checkout.webp, /images/projects/five-element/payment.webp, /images/projects/five-element/membership.webp]
stack: [fastapi, python, postgresql, oracle, sqlalchemy, redis, celery, docker, pytest]
category: Mobile app backend
timeline: July – December 2026
role: Lead Backend Engineer at Qubiko
result: 100 of 100 simultaneous requests succeed in a load simulation, up from 16.
flow: [SMS sign-in, Membership, Class booking, Payment, Push reminder]
---

## The problem

The club already ran on an Oracle system that holds its members, schedules and bills. The mobile app had to work on top of that system.

## What I built

I led backend development of the service between the app and the club's system.

- **Sign-in with one-time SMS codes**, so there are no passwords to forget
- **Memberships and class bookings**, with waitlists
- **Payments that cannot get stuck halfway.** Money is taken last. If an earlier step fails, the hold on the card is released.
- **Push notifications at 500 per minute** instead of 50, so a message to the whole club takes minutes instead of about an hour
- **2,400+ automated tests**

## How it fits together

The club's Oracle system stays the source of truth. The FastAPI service exposes it to the app, keeps the app's own data in PostgreSQL and caches in Redis. Slow work, such as sending notifications, runs in Celery workers, so the app does not wait for it.
