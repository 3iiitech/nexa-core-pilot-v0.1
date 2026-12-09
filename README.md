# Nexa Core Pilot v0.1

A modular pilot workspace for Nexa, the central conversation and AI-orchestration experience within 3III Business OS Nexus (BOSN).

## System boundaries

- **Cloud Computer (Box Simular):** development environment at `/workspace/nexa-core-pilot-v0.1`.
- **GitHub:** source code, issues, pull requests, and development history.
- **Box:** project documents, governance records, handoff notes, and audit evidence.
- **BOSN:** governance and orchestration boundary; human approval remains authoritative.

## Repository status

This repository is a private pilot scaffold. The current files are starter drafts, not production implementation.

- `docs/PROJECT-FOUNDATION-DRAFT.md` — project foundation and workspace map.
- `docs/governance/` — governance notes and approval checkpoints.
- `docs/handoffs/` — handoff records and schema work.
- `bosn-ai-hub/` — starter structure supplied in the BOSN AI Orchestrator Hub reference.
- `apps/`, `services/`, `adapters/`, `packages/`, `tests/` — reserved implementation areas.

## Governance defaults

All generated project specifications start as Draft / Advisory:

- `advisory_only: true`
- `requires_human_approval: true`
- `execution_authorized: false`

AI agents do not approve or sign on behalf of a human. Do not commit secrets, tokens, passwords, raw KYC/PII, or vault material. Use `VAULT_REF:<reference>` or placeholders where a reference is required.

## Getting started

The project runtime and framework have not yet been selected. Do not install application dependencies or deploy until the relevant architecture and implementation decisions are approved.
