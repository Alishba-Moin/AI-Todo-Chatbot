<!--
Sync Impact Report:
Version change: 1.1.0 -> 1.2.0
List of modified principles: None
Added sections: Phase-3 additions to principles, MCP & AGENTS REQUIREMENTS
Removed sections: None
Templates requiring updates:
- .specify/templates/plan-template.md: ⚠ pending
- .specify/templates/spec-template.md: ⚠ pending
- .specify/templates/tasks-template.md: ⚠ pending
- .specify/templates/commands/*.md: ✅ updated
- README.md: ✅ updated
- docs/quickstart.md: ✅ updated
Follow-up TODOs: None
-->
# Project Constitution: Evolution of Todo

**Version**: 1.2.0
**Ratification Date**: 2026-01-16
**Last Amended Date**: 2026-01-16

---

## I. Project Vision & Goals

**Rule**: The primary vision is to evolve a basic todo application through multiple phases, demonstrating best practices in software engineering, architecture, and AI integration. Each phase builds upon the last, introducing new complexities and solutions.
* **Constraints**:
    * Each phase must be a self-contained, deployable unit.
    * Feature sets for each phase must be clearly defined and scoped.
    * Adherence to the specified technology stack for each phase is mandatory.
* **Rationale**: A phased approach allows for incremental development, easier identification of architectural decisions, and a clear progression path. This structure facilitates learning and showcases various engineering principles in a practical context.

---

## II. Core Principles

### I. Comprehensive Specification
**Rule**: All features, functionalities, and non-functional requirements MUST be formally documented in a specification document before implementation begins.
* **Constraints**:
    * Specifications must be clear, unambiguous, and testable.
    * All stakeholders MUST approve the specification prior to planning.
    * Any deviation from the approved specification MUST be formally reviewed and approved.
* **Rationale**: A comprehensive specification ensures alignment among all parties, reduces ambiguity, and provides a single source of truth for development, testing, and deployment.

### II. Iterative Planning & Design
**Rule**: Implementation plans and architectural designs MUST be developed iteratively, with explicit consideration of alternatives, tradeoffs, and adherence to defined principles.
* **Constraints**:
    * Planning artifacts MUST be reviewed and approved by the architect.
    * Significant architectural decisions MUST be documented via ADRs.
    * Plans MUST include a breakdown into actionable, testable tasks.
* **Rationale**: Iterative planning allows for early identification of potential issues, promotes robust design, and ensures that architectural decisions are well-reasoned and documented.

### III. Modular Architecture
**Rule**: The system architecture MUST be modular, promoting high cohesion within modules and low coupling between them.
* **Constraints**:
    * Each module MUST have a clearly defined responsibility and interface.
    * Dependencies between modules MUST be explicit and minimized.
    * Changes within a module SHOULD not necessitate widespread changes across other modules.
* **Rationale**: Modular architecture enhances maintainability, testability, and scalability by isolating concerns and reducing the impact of changes.

### IV. Authentication & Authorization Enforcement
**Rule**: All user-facing and internal API endpoints MUST implement robust authentication to verify user identity and authorization to control access based on roles and permissions.
* **Constraints**:
    * Industry-standard authentication protocols (e.g., JWT) MUST be used.
    * Authorization logic MUST be granular and applied at the API level.
    * Sensitive operations MUST require elevated privileges.
* **Rationale**: Secure authentication and authorization are critical to protect user data and system integrity from unauthorized access and malicious activities.

### V. Test-First When Specified
**Rule**: For critical components and identified high-risk areas, a test-first approach (Test-Driven Development) MUST be adopted, where automated tests are written before the corresponding production code.
* **Constraints**:
    * Test coverage for critical paths MUST meet predefined thresholds.
    * All tests MUST be automated, reliable, and fast-executing.
    * Development teams MUST adhere to the established testing methodologies.
* **Rationale**: Test-first development leads to higher quality code, fewer defects, and a more robust codebase by ensuring that requirements are clearly understood and validated through tests.

### VI. Database Persistence First
**Rule**: For any data that requires storage, the database schema design and persistence layer implementation MUST be prioritized and established before extensive application logic is built around it.
* **Constraints**:
    * Database schemas MUST be version-controlled and managed through migrations.
    * Data integrity and consistency MUST be maintained through appropriate constraints and transactions.
    * Access to the database MUST be mediated through a dedicated persistence layer.
* **Rationale**: Establishing a stable and well-designed persistence layer early in the development cycle prevents costly refactoring later and ensures that data management is robust and scalable.

### VII. Observability & Debuggability
**Rule**: All system components MUST be designed and implemented with comprehensive logging, metrics, and tracing capabilities to enable effective monitoring, debugging, and performance analysis in production.
* **Constraints**:
    * Logging MUST adhere to a structured format and include relevant context.
    * Key performance indicators (KPIs) and error rates MUST be exposed via metrics.
    * Distributed tracing MUST be implemented for complex workflows.
* **Rationale**: Robust observability is essential for understanding system behavior, identifying issues quickly, and ensuring operational stability and performance.

### VIII. Stateless Server Architecture (Phase-3)
**Rule**: In Phase-3, all backend API servers MUST be designed as stateless entities, where no client session data is stored server-side between requests.
* **Constraints**:
    * Client state MUST be managed on the client-side or in external, shared data stores (e.g., distributed cache, database).
    * Server instances MUST be interchangeable and scalable horizontally.
    * Session management (if any) MUST rely on tokens or external services.
* **Rationale**: A stateless server architecture improves scalability, resilience, and simplicity by eliminating sticky sessions and enabling easier load balancing and failover.

### IX. Tool-Driven AI Behavior via MCP
**Rule**: AI agents MUST exclusively interact with the system and execute tasks through well-defined, auditable Tool Calls provided by the Model Control Plane (MCP).
* **Constraints**:
    * AI agents MUST NOT have direct access to backend databases or bypass defined API interfaces.
    * All AI actions MUST be logged and auditable through the MCP.
    * Tool schemas MUST be mandatory and rigorously enforced.
* **Rationale**: This principle ensures security, control, and transparency over AI agent actions, preventing unauthorized access and maintaining a clear audit trail of automated operations.

### X. Conversation Persistence
**Rule**: All conversational data between users and AI agents MUST be persisted in a PostgreSQL database, ensuring durability, retrievability, and historical context.
* **Constraints**:
    * Conversation data MUST be stored in a structured format within the database.
    * Access to conversation history MUST be controlled by appropriate authorization mechanisms.
    * Data retention policies for conversation history MUST be defined and enforced.
* **Rationale**: Persisting conversation data is crucial for maintaining context across sessions, enabling analytics, and providing a comprehensive audit trail for AI interactions.

---

## III. Architectural Constraints

### Frontend:
* **Rule**: The frontend MUST adhere to a specific technology stack to ensure consistency and leverage modern development practices.
    * **Constraints**:
        * OpenAI ChatKit UI: MUST be used for conversational UI components.
        * Next.js App Router: MUST be the foundational framework for server-rendered React applications.
        * TypeScript strict: MUST be used for all frontend code to enforce type safety.
        * Tailwind + shadcn: MUST be used for all styling and UI component libraries.
        * pnpm ONLY: MUST be used as the package manager for frontend dependencies.
    * **Rationale**: This specific stack provides a robust, scalable, and maintainable foundation for building modern web applications, integrating AI capabilities, and ensuring a consistent developer experience.

### Backend:
* **Rule**: The backend MUST adhere to a specific technology stack for consistency, performance, and security.
    * **Constraints**:
        * FastAPI: MUST be used as the web framework for building APIs.
        * SQLModel: MUST be used for database interaction and object-relational mapping (ORM).
        * Neon PostgreSQL: MUST be used as the primary relational database.
        * Better Auth (JWT): MUST be used for authentication and authorization.
        * OpenAI Agents SDK: MUST be used for integrating AI agent capabilities.
        * Official MCP SDK: MUST be used for interacting with the Model Control Plane.
        * uv ONLY: MUST be used as the package manager for backend dependencies.
    * **Rationale**: This backend stack offers high performance, robust data management, secure authentication, and seamless integration with AI and model control plane services.

---

## IV. Specification Numbering Policy

**Rule**: All project specifications MUST follow a sequential phase numbering scheme, with each phase contained within a dedicated directory.
* **Constraints**:
    * Sequential phase numbering: MUST start from 001 and increment (e.g., 001 → 002 → 003).
    * Each phase contained in: MUST reside under `specs/00X-<phase-name>`.
    * Phase-3 MUST specifically map to the directory: `003-todo-ai-chatbot`.
* **Rationale**: This policy ensures clear organization, versioning, and traceability of specifications across different development phases, facilitating project management and historical review.

---

## V. Development Workflow

**Rule**: The project development MUST follow a defined four-stage workflow, each requiring explicit approval before proceeding to the next.
* **Constraints**:
    * `/sp.specify` → approval: The specification MUST be approved.
    * `/sp.plan` → approval: The architectural plan MUST be approved.
    * `/sp.tasks` → approval: The detailed task breakdown MUST be approved.
    * `/sp.implement` → execution: Implementation proceeds after task approval.
* **Rationale**: This structured workflow ensures thorough planning, reduces rework, and maintains quality by incorporating checkpoints for review and approval at critical stages of development.

---

## VI. Quality Gates

**Rule**: Each major stage of the development workflow MUST pass through a defined quality gate to ensure adherence to standards and requirements before progression.
* **Constraints**:
    * Specification Gate: MUST ensure clarity, completeness, and stakeholder alignment.
    * Planning Gate: MUST ensure architectural soundness, principle adherence, and risk mitigation.
    * Task Gate: MUST ensure task actionability, testability, and dependency ordering.
    * Implementation Gate: MUST ensure code quality, functional correctness, and NFR compliance.
* **Rationale**: Quality gates enforce standards at each phase, preventing issues from propagating downstream and ensuring the final product meets all defined quality criteria.

---

## VII. Human-as-Tool Strategy

**Rule**: AI agents MUST treat human users as a specialized tool for clarification, decision-making, and judgment, actively invoking user input when necessary.
* **Constraints**:
    * When to ask user: MUST be invoked for ambiguous requirements, unforeseen dependencies, architectural uncertainty, or major completion checkpoints.
    * How to present options: MUST present clear, concise options with trade-offs, without time estimates.
    * Completion checkpoints: MUST summarize completed work and confirm next steps at major milestones.
* **Rationale**: This strategy optimizes the human-AI collaboration by leveraging human judgment for complex decisions and ensuring transparency and alignment throughout the development process.

---

## VIII. Governance & Amendment

**Rule**: The project constitution, along with other core governance documents, MUST adhere to semantic versioning rules, with a defined compliance process and clear linkage to Architectural Decision Records (ADRs).
* **Constraints**:
    * Semantic versioning rules: MAJOR, MINOR, PATCH increments MUST be applied to the constitution.
    * Compliance process: MUST define procedures for reviewing and enforcing constitutional principles.
    * ADR linkage: Significant amendments or decisions impacting governance MUST be linked to relevant ADRs.
* **Rationale**: A formal governance and amendment process ensures the evolution of project principles is controlled, transparent, and reflective of architectural shifts and lessons learned.

---

## IX. Runtime Guidance

**Rule**: All deployed components MUST adhere to predefined runtime guidance covering operational readiness, monitoring, and incident response.
* **Constraints**:
    * Observability: Comprehensive logs, metrics, and traces MUST be enabled.
    * Alerting: Clear thresholds and on-call ownership MUST be established.
    * Runbooks: Detailed procedures for common operational tasks MUST be maintained.
    * Deployment & Rollback strategies: MUST be well-defined and automated where possible.
    * Feature Flags: MUST be used for controlled rollout and rollback of new features.
* **Rationale**: Adhering to runtime guidance ensures that systems are operable, maintainable, and resilient in production environments, facilitating quick resolution of issues and continuous delivery.

---

## MCP & AGENTS REQUIREMENTS

**Rule**: The AI system MUST operate exclusively through the Model Control Plane (MCP) and adhere to strict interaction protocols.
* **Constraints**:
    * AI must ONLY act through MCP tools: All actions initiated by AI agents MUST be mediated by the MCP.
    * No direct DB access by agent: AI agents MUST NOT directly interact with the database; all data operations MUST go through defined API layers.
    * Stateless FastAPI server: The backend FastAPI server MUST remain stateless.
    * All conversation in PostgreSQL: All conversational history and AI interaction logs MUST be stored in the PostgreSQL database.
    * Tool schemas mandatory: All tools exposed to AI agents MUST have explicitly defined and enforced schemas.
    * Auditable tool calls: Every tool call made by an AI agent MUST be auditable and logged for security and transparency.
* **Rationale**: These requirements ensure a secure, controlled, and transparent AI integration, preventing unauthorized operations, maintaining data integrity, and providing a comprehensive audit trail of AI agent activities.
