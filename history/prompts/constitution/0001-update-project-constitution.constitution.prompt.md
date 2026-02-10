---
id: 0001
title: Update Project Constitution
stage: constitution
date: 2026-01-16
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: 001-in-memory-console-todo
user: alishba
command: /sp.constitution
labels: ["constitution", "governance"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
- .specify/memory/constitution.md
tests:
null
---

## Prompt

. Authentication & Authorization Enforcement
   V. Test-First When Specified
   VI. Database Persistence First
   VII. Observability & Debuggability
   VIII. Stateless Server Architecture (Phase-3)
   IX. Tool-Driven AI Behavior via MCP
   X. Conversation Persistence

   EACH PRINCIPLE MUST CONTAIN:
   - Clear rule statements
   - Bullet constraints
   - Rationale paragraph

4. Architectural Constraints

   MUST DEFINE:

   Frontend:
   - OpenAI ChatKit UI
   - Next.js App Router
   - TypeScript strict
   - Tailwind + shadcn
   - pnpm ONLY

   Backend:
   - FastAPI
   - SQLModel
   - Neon PostgreSQL
   - Better Auth (JWT)
   - OpenAI Agents SDK
   - Official MCP SDK
   - uv ONLY

5. Specification Numbering Policy

   - Sequential phase numbering: 001 → 002 → 003
   - Each phase contained in:
     specs/00X-<phase-name>
   - Phase-3 MUST map to:
     003-ai-chatbot-mcp-todo

6. Development Workflow

   Stages:
   - /sp.specify → approval
   - /sp.plan → approval
   - /sp.tasks → approval
   - /sp.implement → execution

7. Quality Gates

   - Specification Gate
   - Planning Gate
   - Task Gate
   - Implementation Gate

8. Human-as-Tool Strategy

   - When to ask user
   - How to present options
   - Completion checkpoints

9. Governance & Amendment

   - Semantic versioning rules
   - Compliance process
   - ADR linkage

10. Runtime Guidance

STYLE REQUIREMENTS:

- Professional constitutional/legal tone
- NON-NEGOTIABLE language
- No sample code blocks
- No implementation details
- No personal file paths
- Must be technology-accurate
- Hackathon compliant

MCP & AGENTS REQUIREMENTS TO INCLUDE:

- AI must ONLY act through MCP tools
- No direct DB access by agent
- Stateless FastAPI server
- All conversation in PostgreSQL
- Tool schemas mandatory
- Auditable tool calls

VALIDATION CHECKLIST:

- Contains Principles I–X
- Includes Phase-3 additions
- Mentions 003 numbering policy
- Specifies ChatKit + Agents SDK + MCP
- No hardcoded paths
- No code examples
- Version 1.2.0

Generate the COMPLETE document now with zero placeholders.

## Response snapshot

The project constitution has been successfully updated to version 1.2.0. This update includes new principles and architectural constraints, such as a stateless server architecture for Phase-3, tool-driven AI behavior via MCP, and conversation persistence in PostgreSQL. The version bump is minor (1.1.0 -> 1.2.0) due to the addition of new principles and materially expanded guidance.

The following templates require manual review and update to align with the new constitution:
- .specify/templates/plan-template.md
- .specify/templates/spec-template.md
- .specify/templates/tasks-template.md

A suggested commit message is: `docs: amend constitution to v1.2.0 (principle additions + architectural constraints)`

## Outcome

- ✅ Impact: Project constitution updated to version 1.2.0 with new principles and architectural constraints.
- 🧪 Tests: No new tests were run as part of constitution update.
- 📁 Files: Updated .specify/memory/constitution.md.
- 🔁 Next prompts: Review pending template updates.
- 🧠 Reflection: Successfully updated constitution and identified dependent templates for manual review.

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A
