---
title: AutoDeploy
description: A self-hosted Heroku-style platform. Connect a GitHub repository, and it builds and runs the app on your own server.
date: 2026-12-29
kind: product
order: 6
color: "#8d93ff"
ink: dark
preview: /images/projects/autodeploy/deployments.webp
demoData: true
gallery: [/images/projects/autodeploy/deployments.webp, /images/projects/autodeploy/log.webp, /images/projects/autodeploy/overview.webp, /images/projects/autodeploy/catalog.webp]
stack: [fastapi, python, mcp servers, postgresql, nuxtjs, docker, traefik, grafana, opentelemetry]
repoUrl: https://github.com/AstralMortem/AutoDeploy
docUrl: https://astralmortem.github.io/AutoDeploy/
category: Developer platform
timeline: December 2026, early version
result: AI assistants can deploy apps and read logs through MCP.
flow: [Git push, Isolated build, Health check, Domain and HTTPS, Logs and metrics]
---

## What it does

AutoDeploy turns one Linux server into a small private cloud.

- Deploys from GitHub, any public Git URL or a ready-made image, with live logs and one-click rollback
- Creates PostgreSQL, MySQL, MongoDB, Redis and RabbitMQ in one click and passes the connection URL to the app
- Starts a temporary copy of the environment for every pull request
- Runs scheduled commands, daily backups and alerts
- Has an API and an MCP server, so scripts and AI assistants can operate it

## Decisions worth reading

- **Only the worker can reach Docker.** The internet-facing API has no access to the Docker socket, because that access equals root on the host.
- **The job queue is a PostgreSQL table.** Jobs are claimed with `FOR UPDATE SKIP LOCKED`, so builds survive restarts without an extra message broker.
- **Environments are isolated by network.** Apps in one environment find each other by name and cannot see other environments.

## Status

This is an early version. It has automated tests, many of them against real Docker and databases, but it has not been proven on production servers yet.
