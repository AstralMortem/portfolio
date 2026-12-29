---
title: I2PFS
description: An anonymous distributed file system for the I2P network. I wrote the protocol specification and its Rust implementation.
date: 2026-12-11
kind: opensource
order: 12
color: "#53347f"
ink: light
stack: [rust]
repoUrl: https://github.com/AstralMortem/i2pfs-rs
docUrl: https://astralmortem.github.io/i2pfs-spec/
category: Protocol design, Rust
timeline: 2026
result: 180+ tests.
flow: [Split file, Encrypt chunks, Announce, Fetch over I2P, Verify]
---

## What it is

I2PFS stores files across many nodes of the I2P anonymous network. A file is split into 32 KiB chunks, and each chunk is encrypted with its own key before it leaves the publisher. A node that stores a chunk never learns the key that opens it.

## What I made

- **The protocol specification**, covering the threat model, formats, peer lookup and block exchange
- **A Rust implementation** with a node daemon and a command-line tool
- **[i2psam](https://github.com/AstralMortem/i2psam)**, an async Python client for the I2P SAM protocol

The project publishes a [compliance checklist](https://github.com/AstralMortem/i2pfs-rs/blob/HEAD/docs/compliance.md) that shows which parts of the specification are done and which are not.
