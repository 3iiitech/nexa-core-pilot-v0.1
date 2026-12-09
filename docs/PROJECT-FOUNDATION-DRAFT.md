# Nexa Core Pilot v0.1 — Project Foundation (DRAFT)

```yaml
correlation_id: bdbaebc8-22c7-4416-9761-da0aa917c510
task_id: NEXA-FOUNDATION-001
source: ChatGPT
destination: GitHub / Box
organization: 3iiitech
repository: nexa-core-pilot-v0.1
box_root_folder_id: "444691226202"
document_status: DRAFT
advisory_only: true
requires_human_approval: true
execution_authorized: false
```

## Purpose

Establish a shared, modular workspace for the Nexa Core Pilot v0.1. Nexa is the central user-facing conversation and coordination layer; BOSN provides governance and orchestration boundaries behind it.

## Source-of-truth boundaries

| System | Responsibility |
|---|---|
| Box Simular Cloud Computer | Development workstation; working tree at `/workspace/nexa-core-pilot-v0.1` |
| GitHub `3iiitech/nexa-core-pilot-v0.1` | Source code, branches, issues, pull requests, and development history |
| Box folder `Nexa/` | Approved and draft specifications, governance records, handoffs, and audit evidence |
| BOSN | Governance, human approval, orchestration policy, and evidence requirements |

## Proposed workspace map

```text
nexa-core-pilot-v0.1/
├── apps/central-chat/
├── services/
│   ├── orchestrator/
│   ├── context-service/
│   ├── agent-runtime/
│   └── audit-service/
├── adapters/
├── packages/
├── bosn-ai-hub/
│   ├── src/config/bosnContextPack.ts
│   ├── src/types/handoff.ts
│   ├── src/components/BosnAiOrchestrator.tsx
│   └── src/server/aiRouterHandler.ts
├── docs/
├── tests/
└── .github/
```

The `bosn-ai-hub/` starter tree follows the supplied `bosn-ai-orchestrator-hub.txt` reference. The remaining folders are reserved pilot workspaces; their runtime/framework choices are intentionally not preselected.

## Core modules

1. Task & Workflow Center
2. AI Agent Orchestration
3. Integration & Adapter Hub
4. Governance & Evidence
5. Central Conversation & Context Hub

## Initial vertical slice

User message → Nexa router → agent connector → response → central chat → audit/correlation record.

## Approval gates

Human approval is required before schema/migration/RLS/IAM/permission changes, staging or production deployment, partner/gateway/webhook/contracts/IP changes, wallet/payment/ledger work, secrets/vault changes, KYC/PII handling, OSS/IP release, and Box permission/shared-link changes.

## Explicit exclusions

- No credentials, API keys, tokens, passwords, service-role keys, or raw KYC/PII are stored here.
- No production deployment or permission changes are authorized by this scaffold.
- The uploaded `Admin Console Prototype TH_EN (33789bet.vip) (1).html` is a separate admin-console prototype and is not part of the Nexa source tree; it is intentionally excluded from this repository.

## Box document location

`Nexa/00_Project_Governance/Project_Foundation/`

The Box copy of this foundation note is maintained separately from this GitHub source tree. Cross-reference updates should preserve the same `correlation_id`.
