# Security Policy

## Reporting a vulnerability

Please do not publish exploitable security details in a public issue.

Use GitHub's private vulnerability reporting for this repository if enabled. Otherwise contact the repository owner through a private channel and include:
- affected file or component;
- impact and realistic attack scenario;
- steps to reproduce;
- suggested mitigation, if known.

## Framework guidance

This repository is educational guidance, not a security certification. Agents must:
- never commit secrets or expose server credentials in browser bundles;
- validate and authorize on the server, not only in the UI;
- validate untrusted input and encode output appropriately;
- use maintained dependencies and review advisories;
- avoid unsafe defaults and explain security trade-offs;
- avoid claiming a system is secure without a scoped review and evidence.
