---
title: MedVoice
description: Offline desktop app that transcribes and summarises patient consultations with local AI models.
date: 2025-06-09
preview: /images/projects/medvoice/preview.png
kind: product
order: 8
color: "#a9ded3"
ink: dark
stack: [tauri, rust, fastapi, python, postgresql, sqlalchemy, nuxtjs, typescript, tailwindcss, github actions]
repoUrl: https://github.com/AstralMortem/med-voice
gallery: [/images/projects/medvoice/1.png, /images/projects/medvoice/2.png, /images/projects/medvoice/4.png, /images/projects/medvoice/3.png]
category: Desktop app, bachelor's thesis
timeline: 3 months, 2025
result: Recordings never leave the computer.
---

## The problem

Doctors spend a lot of time writing down what was said. Patient conversations are private, so sending them to a cloud service is not an option.

## How it works

The app records the consultation, turns speech into text and writes a summary, all on the same computer.

- **Speech to text** with Whisper, through [whisper-rs](https://github.com/tazz4843/whisper-rs)
- **Summaries** from a local language model, through [ollama-rs](https://github.com/pepperoni21/ollama-rs)
- **Appointment records** in a local PostgreSQL database, behind a small FastAPI service
- **Desktop interface** built with [Tauri](https://tauri.app/) and Nuxt
