# Tasks: Todo AI Chatbot
**Input**: Design documents from `/specs/003-todo-ai-chatbot/`
**Prerequisites**: plan.md (required), spec.md (required)
**Tests**: Tests are NOT explicitly required in the specification. Implementation-only tasks below.
**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.
**Branch**: `003-todo-ai-chatbot` | **Created**: 2026-01-19

## Format: `[ID] [P?] [Story?] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions
---

## Phase 1: Setup
**Purpose**: Project initialization and dependency installation
- [x] T001 [P] Add OpenAI Agents SDK and Official MCP SDK dependencies to backend/pyproject.toml or requirements.txt
- [x] T002 [P] Add OpenAI ChatKit compatible dependencies (or @assistant-ui/react + ai sdk) to frontend/package.json
- [x] T003 [P] Add required environment variables (OPENAI_API_KEY, OPENAI_MODEL) to backend/.env.backend.example
- [x] T004 [P] Update backend configuration to load OpenAI settings from environment (backend/src/core/config.py)
**Checkpoint**: Dependencies installed, configuration updated

---

## Phase 2: Foundational (Blocking Prerequisites)
**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented  
**⚠️ CRITICAL**: No user story work can begin until this phase is complete

### Database Models
- [x] T005 [P] Create SQLModel `Conversation` entity (backend/src/models/conversation.py)
- [x] T006 [P] Create SQLModel `Message` entity (backend/src/models/message.py)
- [x] T007 [P] Update existing User model with conversations relationship (backend/src/models/user.py)
- [x] T008 [P] Export new models in module init (backend/src/models/__init__.py)
- [ ] T009 [P] Create Alembic migration script for new conversation/message tables (backend/alembic/versions/)

### MCP Module Structure
- [ ] T010 [P] Create MCP module init file (backend/src/mcp/__init__.py)
- [ ] T011 [P] Create base MCP tools file with skeleton (backend/src/mcp/tools.py)
- [ ] T012 [P] Create AI agent configuration file (backend/src/mcp/agent.py)

### Services
- [ ] T013 [P] Create conversation persistence service (get/create/store/fetch) (backend/src/services/conversations.py)
- [ ] T014 [P] Create chat orchestration service skeleton (backend/src/services/chat.py)

### Frontend Types
- [ ] T015 [P] Create TypeScript types for chat entities (frontend/src/types/chat.ts)
**Checkpoint**: Foundation ready — user story implementation can now begin

---

## Phase 3: User Story 1 – Natural Language Task Creation (Priority: P1) 🎯 MVP
**Goal**: Users can create tasks by typing natural language like "Add a task to buy groceries"
**Independent Test**: Send "Add a task to buy groceries" → verify new task in DB

- [ ] T016 [US1] Implement `add_task` MCP tool (backend/src/mcp/tools.py)
- [ ] T017 [US1] Configure AI agent with `add_task` tool + system prompt (backend/src/mcp/agent.py)
- [ ] T018 [US1] Implement chat flow: load history → invoke agent → store messages (backend/src/services/chat.py)
- [ ] T019 [US1] Create POST /api/chat endpoint (backend/src/api/chat.py)
- [ ] T020 [US1] Register chat router in main app (backend/src/main.py)
- [ ] T021 [P] [US1] Create message display component (frontend/src/components/ChatMessage.tsx)
- [ ] T022 [P] [US1] Create message input component (frontend/src/components/ChatInput.tsx)
- [ ] T023 [US1] Create main chat interface component (frontend/src/components/ChatInterface.tsx)
- [ ] T024 [US1] Add chat API client functions (sendMessage, getHistory) (frontend/src/lib/api.ts)
- [ ] T025 [US1] Replace main page content with ChatInterface (frontend/src/app/page.tsx)
**Checkpoint**: User Story 1 complete – users can create tasks via chat

---

## Phase 4: User Story 2 – Viewing Tasks via Chat (Priority: P2)
**Goal**: Users can ask "Show me my tasks" and see their task list
- [ ] T026 [US2] Implement `list_tasks` MCP tool (backend/src/mcp/tools.py)
- [ ] T027 [US2] Register & configure `list_tasks` in AI agent (backend/src/mcp/agent.py)
**Checkpoint**: User Story 2 complete

---

## Phase 5: User Story 3 – Completing Tasks via Chat (Priority: P3)
**Goal**: Users can say "Mark as done" to complete tasks
- [ ] T028 [US3] Implement `complete_task` MCP tool (backend/src/mcp/tools.py)
- [ ] T029 [US3] Register & configure `complete_task` in AI agent (backend/src/mcp/agent.py)
**Checkpoint**: User Story 3 complete

---

## Phase 6: User Story 4 – Updating Tasks via Chat (Priority: P4)
**Goal**: Users can update title/description via chat
- [ ] T030 [US4] Implement `update_task` MCP tool (backend/src/mcp/tools.py)
- [ ] T031 [US4] Register & configure `update_task` in AI agent (backend/src/mcp/agent.py)
**Checkpoint**: User Story 4 complete

---

## Phase 7: User Story 5 – Deleting Tasks via Chat (Priority: P5)
**Goal**: Users can delete tasks via natural language
- [ ] T032 [US5] Implement `delete_task` MCP tool (backend/src/mcp/tools.py)
- [ ] T033 [US5] Register & configure `delete_task` in AI agent (backend/src/mcp/agent.py)
**Checkpoint**: User Story 5 complete – full CRUD via chat operational

---

## Phase 8: User Story 6 – Conversation Continuity (Priority: P6)
**Goal**: Chat history persists across refreshes/sessions
- [ ] T034 [US6] Implement GET /api/conversations endpoint (backend/src/api/chat.py)
- [ ] T035 [US6] Load & display conversation history on mount (frontend/src/components/ChatInterface.tsx)
- [ ] T036 [US6] Pass full context (recent messages) to agent on every request (backend/src/services/chat.py)
**Checkpoint**: User Story 6 complete – persistence working

---

## Phase 9: Polish & Cross-Cutting Concerns
**Purpose**: Error handling, edge cases, observability & final validation
- [ ] T037 [P] Add structured logging for MCP tool calls & agent invocations
- [ ] T038 [P] Implement comprehensive error handling & user-friendly messages
- [ ] T039 [P] Add loading indicators & disable input during processing (frontend)
- [ ] T040 [P] Handle ambiguous task references (ask for clarification)
- [ ] T041 [P] Implement basic rate limiting / request validation
- [ ] T042 [P] Run all database migrations on dev environment
- [ ] T043 [P] Manually validate all acceptance scenarios from spec
- [ ] T044 [P] Update README.md with current Phase 3 status & setup notes
**Checkpoint**: Project polished & ready for final review

---

## Dependencies & Execution Order
### Phase Dependencies
Phase 1 → Phase 2 (blocks everything)
↓
Phase 2 → Phase 3 (US1 MVP)
↓
Phase 3 → Phases 4–7 (can run in parallel after US1 infrastructure)
↓
Phase 8 (after all CRUD stories)
↓
Phase 9 (final polish)


### Implementation Strategy
MVP First: Complete Phase 1 → 2 → 3 (US1) → validate task creation  
Incremental: Add one user story at a time, validate each checkpoint

### Task Count Summary
| Phase     | Tasks | Parallel | Sequential |
|-----------|-------|----------|------------|
| Phase 1   | 4     | 4        | 0          |
| Phase 2   | 11    | 11       | 0          |
| Phase 3   | 10    | 8        | 2          |
| Phase 4–7 | 8     | 8        | 0          |
| Phase 8   | 3     | 3        | 0          |
| Phase 9   | 8     | 8        | 0          |
| **Total** | **44**| **42**   | **2**      |

---

## Notes
- Commit after each task or logical group of tasks
- Use Claude Code exclusively for implementation (Constitution Principle II)
- Stop at any checkpoint to test & validate the corresponding user story
- Keep all changes stateless – fetch/store everything from/to database