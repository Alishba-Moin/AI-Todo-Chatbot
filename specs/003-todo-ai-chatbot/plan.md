# Implementation Plan: Todo AI Chatbot – Phase 3

**Branch**: `001-ai-todo-chatbot` | **Date**: 2026-01-17 | **Spec**: [./spec.md]
**Input**: Feature specification from `/specs/001-ai-todo-chatbot/spec.md`

## Summary

This plan outlines the implementation for Phase 3 of the Todo AI Chatbot, focusing on developing an AI-powered conversational interface for todo list management. Key components include a FastAPI backend, Next.js frontend, PostgreSQL for persistent storage, and OpenAI Agents SDK for AI capabilities, all interacting via MCP tools. The architecture will be stateless and leverage JWT for authentication.

## Technical Context

**Language/Version**: Python 3.11+ (Backend), TypeScript/JavaScript (Frontend)
**Primary Dependencies**: FastAPI, SQLModel, Next.js, React, OpenAI Agents SDK, MCP SDK, Langchain
**Storage**: Neon PostgreSQL
**Testing**: Pytest (Backend), Jest/React Testing Library (Frontend)
**Target Platform**: Linux server (Backend), Web Browser (Frontend)
**Project Type**: Web Application (Frontend + Backend)
**Performance Goals**: Task creation <5s, List response <3s (for 95% of requests)
**Constraints**: Stateless server, JWT authentication, all task mutations via MCP tools only, no direct DB writes by AI agent, tool-driven AI behavior via MCP.
**Scale/Scope**: Multi-user support, persistent conversation history, natural language CRUD operations for tasks.

## Constitution Check

| Principle | Status | Justification |
|---|---|---|
| Record every user input verbatim in a PHR | PASS | PHRs will be created automatically for every user prompt. |
| ADR suggestions for significant decisions | PASS | Architectural decisions will be evaluated for ADR suggestions. |
| Human as Tool Strategy | PASS | User interaction will be invoked for ambiguity or critical decisions. |
| Clarify and plan first | PASS | This planning phase is a direct result of clarifying and planning. |
| Stateless server architecture for Phase-3 | PASS | The backend will be implemented as a stateless FastAPI service. |
| All task operations ONLY through MCP tools | PASS | All task CRUD operations will exclusively use defined MCP tools. |
| Conversation persistence in PostgreSQL | PASS | PostgreSQL will be used to store conversation history and context. |
| JWT based authentication | PASS | JWT will be the sole mechanism for user authentication. |
| No direct DB access by AI agent | PASS | The AI agent will interact with task data only through MCP tools, not directly with the database. |
| Tool-driven AI behavior via MCP | PASS | The AI will leverage MCP tools to perform task-related actions. |

## Project Structure

### Documentation (this feature)

```text
specs/001-ai-todo-chatbot/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command) - (Will be N/A for this phase)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command) - (Will be N/A for this phase)
├── contracts/           # Phase 1 output (/sp.plan command) - (Will contain API contracts)
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)

```text
backend/
├── src/
│   ├── api/             # FastAPI endpoints for chat and conversations
│   ├── services/        # Business logic, MCP tool integration, AI orchestration
│   ├── models/          # SQLModel definitions for Conversation and Message
│   ├── core/            # Configuration, database setup, auth utilities
│   └── main.py          # FastAPI application entry point
└── tests/
    ├── unit/
    ├── integration/
    └── contract/

frontend/
├── app/                  # Next.js App Router (ROOT)
│   └── chat/
│       └── page.tsx
├── components/           # Chat UI components
│   ├── ChatMessage.tsx
│   ├── ChatInput.tsx
│   └── ChatWindow.tsx
├── lib/                  # API client + helpers
│   └── api.ts
├── public/
├── package.json
└── next.config.ts

```

**Structure Decision**: The project will adopt a standard web application structure with separate `backend/` (FastAPI) and `frontend/` (Next.js) directories, as this aligns with the distributed nature of the AI chatbot and provides clear separation of concerns. This structure supports horizontal scalability and independent development of the frontend and backend components.

## Implementation Phases

### Phase 3.1: Backend Foundation

-   Set up FastAPI application with uvicorn.
-   Configure PostgreSQL connection using SQLModel.
-   Implement JWT-based authentication middleware.
-   Define SQLModel schemas for `Conversation` and `Message` entities.
-   Create basic endpoints for health checks and authentication.

### Phase 3.2: MCP Tools Integration

-   Develop Python functions to wrap each required MCP tool (`add_task`, `list_tasks`, `complete_task`, `update_task`, `delete_task`).
-   Ensure these functions handle input/output consistent with the `spec.md` (e.g., `user_id`, `title`, `id`, `fields`).
-   Implement robust error handling and structured JSON responses.

### Phase 3.3: Chat API

-   Implement the `POST /api/chat` endpoint:
    -   Receive natural language user input.
    -   Retrieve multi-turn conversation context from PostgreSQL based on `user_id`.
    -   Integrate OpenAI Agents SDK to parse user intent and call appropriate MCP tools.
    -   Orchestrate calls to MCP tool wrapper functions (from Phase 3.2).
    -   Store user and assistant messages in PostgreSQL.
    -   Return AI-generated responses, confirmations, or error messages.
-   Implement the `GET /api/conversations` endpoint to fetch conversation history for a user.

### Phase 3.4: Frontend UI

-   Develop the Next.js chat interface:
    -   Input field for natural language commands.
    -   Display area for conversation history (user and assistant messages).
    -   Implement a loading indicator for AI processing.
    -   Integrate with the `POST /api/chat` and `GET /api/conversations` APIs.
    -   Ensure UI persists conversation history across refreshes.

### Phase 3.5: Validation

-   Implement unit and integration tests for backend services and API endpoints.
-   Implement frontend unit and E2E tests for the chat UI and user flows.
-   Conduct security review for JWT implementation and user isolation.
-   Verify all success criteria (SC-001 to SC-008) are met.
-   Ensure comprehensive error handling and user-friendly messages.

## API Design

### `POST /chat`

-   **Description**: Processes natural language user input, parses intent, executes task operations via MCP tools, and returns an AI-generated response.
-   **Authentication**: Required (JWT in `Authorization` header).
-   **Request Body**:
    ```json
    {
      "message": "string" 
      "conversation_id": "optional"
    }
    ```
-   **Response Body (Success 200)**:
    ```json
    {
      "message": {...},
      "conversation_id": "uuid"
    }
    ```
-   **Error Responses**:
    -   `400 Bad Request`: Invalid input, ambiguous command.
    -   `401 Unauthorized`: Missing or invalid JWT.
    -   `500 Internal Server Error`: AI processing failure, MCP tool error.

### `GET /conversations`

-   **Description**: Retrieves the full conversation history for the authenticated user.
-   **Authentication**: Required (JWT in `Authorization` header).
-   **Query Parameters**: None (user_id derived from JWT).
-   **Response Body (Success 200)**:
    ```json
    [
      {
        "message": {
        "id": "uuid",
        "role": "assistant",
        "content": "string",
        "created_at": "ISO8601"
        },
        "conversation_id": "uuid"
      }
    ]
    ```
-   **Error Responses**:
    -   `401 Unauthorized`: Missing or invalid JWT.
    -   `500 Internal Server Error`: Database error.

## MCP Tools Definition

All MCP tools will expose a consistent interface for the AI agent.

-   `add_task(user_id: str, title: str, description: Optional[str] = None) -> Dict`:
    -   Creates a new task for the specified user.
    -   Returns the newly created task's details, including its ID.

-   `list_tasks(user_id: str, completed: Optional[str]) -> List[Dict]`:
    -   Retrieves all tasks for the specified user.
    -   Returns a list of task objects, each with ID, title, description, and status.

-   `complete_task(user_id: str, task_identifier: str) -> Dict`:
    -   Marks a specific task as completed for the user.
    -   Returns the updated task's details.

-   `update_task(user_id: str, task_identifier: str, fields: Dict) -> Dict`:
    -   Updates specified fields (e.g., `title`, `description`, `status`) of a task.
    -   `fields` dictionary contains key-value pairs for updates.
    -   Returns the updated task's details.

-   `delete_task(user_id: str, task_identifier: str) -> Dict`:
    -   Deletes a specific task for the user.
    -   Returns a confirmation of deletion or the deleted task's ID.

-   `Structured JSON responses`: All MCP tools will return predictable JSON structures for easy parsing by the AI agent.

## Risks & Mitigation

1.  **Risk**: AI intent parsing inaccuracies leading to incorrect task operations.
    -   **Mitigation**: Implement robust prompt engineering, fine-tune AI model if necessary, incorporate user-friendly confirmation steps (FR-008), and allow for correction mechanisms.
2.  **Risk**: Performance bottlenecks with real-time AI processing and database access for multi-turn context.
    -   **Mitigation**: Optimize database queries, implement caching strategies for frequently accessed data (e.g., conversation history segments), utilize efficient AI model inference, and ensure horizontal scalability (FR-026).
3.  **Risk**: Security vulnerabilities in JWT implementation or cross-user data access.
    -   **Mitigation**: Adhere strictly to security best practices for JWT (secure key management, proper validation), implement rigorous user isolation checks at all API and MCP tool levels (FR-021, FR-022, FR-023), and conduct security audits.
4.  **Risk**: Complex debugging due to distributed nature (Frontend, Backend, AI, MCP Tools, DB).
    -   **Mitigation**: Implement comprehensive logging, tracing (e.g., OpenTelemetry), and monitoring across all components. Utilize structured logging for easier analysis of AI decisions and tool calls.

## Definition of Done

-   All user stories (User Story 1-6) are fully implemented and demonstrable.
-   All functional requirements (FR-001 to FR-026) are met and verified.
-   All success criteria (SC-001 to SC-008) are achieved.
-   Backend API endpoints are documented (e.g., OpenAPI/Swagger).
-   Unit, integration, and E2E tests pass with sufficient coverage.
-   Security review completed, and all vulnerabilities addressed.
-   Deployment and rollback strategies are defined and tested (as part of broader DevOps).
-   Code adheres to project coding standards and principles defined in the Project Constitution.

## Next Steps

Proceed to task breakdown and generation using the `/sp.tasks` command.