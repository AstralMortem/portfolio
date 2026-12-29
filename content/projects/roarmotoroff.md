---
title: RoarMotoroff
description: Online car parts store where customers pick their car and see only the parts that fit.
date: 2026-12-25
preview: /images/projects/roarmotoroff/preview.png
kind: client
order: 4
color: "#c4161c"
ink: light
gallery: [/images/projects/roarmotoroff/1.png, /images/projects/roarmotoroff/2.png, /images/projects/roarmotoroff/4.png, /images/projects/roarmotoroff/3.png]
stack: [django, drf, python, postgresql, redis, celery, nuxtjs, typescript, tailwindcss, docker, github actions, opentelemetry]
category: E-commerce
timeline: February – September 2025, returned in 2026
role: Full Stack Engineer
result: Built end to end, from database design to deployment.
---

## The problem

A car part either fits or it does not. Customers need to choose their car once and stop checking compatibility by hand.

## What I built

- **A catalog that knows cars**, searchable by make, model, generation and configuration
- **Orders, stock and customer accounts**, including a garage for saved cars
- **Nova Poshta delivery**: shipping cost, branch choice, shipment creation and tracking
- **Automatic updates** of the catalog, stock and notifications, running in the background with Celery

## Coming back in 2026

I returned to move payments to LiqPay and to add OpenTelemetry tracing and metrics.
