# NATIONAL INSTITUTE OF TECHNOLOGY, WARANGAL
## Department of Computer Science and Engineering

---

# PROJECT REPORT
# DevFlow AI - Autonomous Developer Collaboration Platform

**Submitted in partial fulfilment of the Final Evaluation of the course**  
**CS1303 - Full Stack Development**

---

### Project Metadata

| Field | Details |
| :--- | :--- |
| **Project title** | DevFlow AI - Autonomous Developer Collaboration Platform |
| **Project type** | [Individual / Team of N] |
| **Student name(s) and roll number(s)** | [Student Name 1 - Roll No.]<br>[Student Name 2 - Roll No.] *(if team)* |
| **Team lead [Team only]** | [Name - Roll No.] |
| **Course instructor / guide** | [Instructor Name, Designation] |
| **Department** | Computer Science and Engineering |
| **Academic year / semester** | [2026-2027 / Semester V (or VI)] |
| **Date of submission** | [DD/MM/YYYY] |
| **GitHub repository** | [https://github.com/your-username/devflow-ai] |
| **Live deployment (if any)** | [http://localhost:3000 / Production URL] |
| **Demo video** | [Demo Video Link / URL] |

---

\newpage

## Certificate

This is to certify that the project report titled **"DevFlow AI - Autonomous Developer Collaboration Platform"** is a bonafide record of the work carried out by **[Student Name(s) and Roll No(s).]** in the Department of Computer Science and Engineering, National Institute of Technology, Warangal, during the academic year **[2026-2027]**, as part of the final evaluation of the course **CS1303 - Full Stack Development**.

<br><br><br>

| Course Instructor | Head of Department |
| :--- | :--- |
| **[Name and signature]** | **[Name and signature]** |
| Department of CSE | Department of CSE |
| NIT Warangal | NIT Warangal |

<br>

**Date:** [DD/MM/YYYY]  
**Place:** Warangal

---

\newpage

## Acknowledgement

We express our sincere gratitude to our course instructor, **[Instructor Name]**, for their continuous guidance, invaluable technical insights, and encouragement throughout the duration of the CS1303 Full Stack Development course. We also extend our appreciation to the laboratory staff and teaching assistants of the Department of Computer Science and Engineering, National Institute of Technology, Warangal, for providing the necessary computational infrastructure and support. Finally, we thank our peers and teammates for their collaborative spirit, critical feedback, and stimulating discussions that significantly contributed to the successful completion of this project.

---

\newpage

## Abstract

Modern software engineering teams face severe productivity bottlenecks caused by fragmented workflows across disconnected tools for task tracking, team communication, version control, and code debugging. This project presents **DevFlow AI**, an autonomous, unified developer collaboration platform that bridges the gap between project management, real-time communication, and artificial intelligence. DevFlow AI was developed using **Next.js 16 (React 19)** with **Tailwind CSS v4** for the frontend, **Node.js** and **Express** with **Socket.io** for the backend, and **PostgreSQL 16** managed via **Prisma ORM** for persistent relational storage. The platform features an interactive 4-column Jira-style Kanban board with fluid drag-and-drop powered by `@dnd-kit`, real-time multi-tenant chat rooms with live typing indicators and presence tracking, an analytics dashboard rendering velocity and completion distributions using **Recharts**, and direct **GitHub** repository activity monitoring. Central to the platform is the **Gemini 2.5 Flash AI Center**, which enables automated feature-to-task decomposition with 1-click Kanban import, intelligent stack trace and error log debugging with root cause analysis, automated meeting/standup summarization, and agile sprint roadmapping. The system was verified through end-to-end integration and API test suites and containerized via Docker and Docker Compose for production deployment.

**Keywords:** Next.js, Node.js, Express, Socket.io, PostgreSQL, Prisma ORM, Google Gemini AI, Kanban, Real-Time Systems, Full Stack Development.

---

\newpage

## Table of Contents

- **Certificate**
- **Acknowledgement**
- **Abstract**
- **List of Figures**
- **List of Tables**
1. [Introduction](#1-introduction)
   - 1.1 [Background and Motivation](#11-background-and-motivation)
   - 1.2 [Problem Statement](#12-problem-statement)
   - 1.3 [Objectives](#13-objectives)
   - 1.4 [Scope and Limitations](#14-scope-and-limitations)
   - 1.5 [Existing Systems / Similar Websites](#15-existing-systems--similar-websites)
   - 1.6 [Target Users](#16-target-users)
   - 1.7 [Report Organization](#17-report-organization)
2. [Requirements and Technology Stack](#2-requirements-and-technology-stack)
   - 2.1 [Functional Requirements](#21-functional-requirements)
   - 2.2 [Non-Functional Requirements](#22-non-functional-requirements)
   - 2.3 [Technology Stack](#23-technology-stack)
   - 2.4 [Development Environment and Tools](#24-development-environment-and-tools)
3. [System Design](#3-system-design)
   - 3.1 [System Architecture](#31-system-architecture)
   - 3.2 [Frontend Design](#32-frontend-design)
   - 3.3 [Database Design](#33-database-design)
   - 3.4 [API Design](#34-api-design)
   - 3.5 [UI Design / Wireframes](#35-ui-design--wireframes)
   - 3.6 [Security and Validation Design](#36-security-and-validation-design)
4. [Implementation](#4-implementation)
   - 4.1 [Project Structure](#41-project-structure)
   - 4.2 [Frontend Implementation](#42-frontend-implementation)
   - 4.3 [Backend Implementation](#43-backend-implementation)
   - 4.4 [Database Implementation](#44-database-implementation)
   - 4.5 [Authentication and Authorisation](#45-authentication-and-authorisation)
   - 4.6 [Version Control and Deployment](#46-version-control-and-deployment)
   - 4.7 [Use of AI Tools and External Help](#47-use-of-ai-tools-and-external-help)
   - 4.8 [Challenges Faced and Solutions](#48-challenges-faced-and-solutions)
5. [Testing and Results](#5-testing-and-results)
   - 5.1 [Testing Approach](#51-testing-approach)
   - 5.2 [Test Cases](#52-test-cases)
   - 5.3 [API Testing Evidence](#53-api-testing-evidence)
   - 5.4 [Screenshots of the Application](#54-screenshots-of-the-application)
   - 5.5 [Results and Discussion](#55-results-and-discussion)
   - 5.6 [Known Issues](#56-known-issues)
6. [Team Contribution](#6-team-contribution)
   - 6.1 [Team Details](#61-team-details)
   - 6.2 [Individual Contributions](#62-individual-contributions)
   - 6.3 [Collaboration Approach](#63-collaboration-approach)
   - 6.4 [Team Declaration](#64-team-declaration)
7. [Conclusion and Future Scope](#7-conclusion-and-future-scope)
   - 7.1 [Conclusion](#71-conclusion)
   - 7.2 [Learning Outcomes](#72-learning-outcomes)
   - 7.3 [Future Scope](#73-future-scope)
8. [References](#8-references)
9. [Appendices](#9-appendices)

---

### List of Figures

- **Figure 3.1**: DevFlow AI System Architecture & Data Flow
- **Figure 3.2**: Frontend Component Hierarchy & State Propagation Tree
- **Figure 3.3**: Entity-Relationship (ER) Schema Diagram
- **Figure 3.4**: Dashboard Wireframe & Analytics UI Layout
- **Figure 3.5**: Jira-Style Drag-and-Drop Kanban Board Layout
- **Figure 3.6**: Gemini AI Center & 1-Click Task Import Wireframe
- **Figure 5.1**: Authentication Interface (Login & Registration)
- **Figure 5.2**: Analytics Dashboard & Team Velocity Overview
- **Figure 5.3**: Kanban Board with Interactive `@dnd-kit` Drag-and-Drop
- **Figure 5.4**: Real-Time Team Chat with Live Presence & Typing Broadcast
- **Figure 5.5**: Gemini 2.5 Flash AI Center (Task Generator & 1-Click Import)
- **Figure 5.6**: Automated Error & Stack Trace Debugging Analysis
- **Figure 5.7**: GitHub Repository Explorer & Commit Tracker

---

### List of Tables

- **Table 1.1**: Scope and Limitations
- **Table 1.2**: Competitive Analysis of Existing Systems vs. DevFlow AI
- **Table 2.1**: Functional Requirements Specification (FR1 - FR10)
- **Table 2.2**: Full Stack Technology Matrix and Justification
- **Table 2.3**: Development Environment Specifications
- **Table 3.1**: Frontend Page Routing, Component Mapping, and State Scope
- **Table 3.2**: Relational Database Schema & Model Definition
- **Table 3.3**: Core REST API Specification
- **Table 4.1**: Version Control and Deployment Configuration
- **Table 4.2**: Use of AI Tools and External References
- **Table 4.3**: Key Engineering Challenges Encountered and Solutions
- **Table 5.1**: Comprehensive Functional Test Case Execution Matrix
- **Table 5.2**: Project Objectives Evaluation and Status Matrix

---

\newpage

# 1. Introduction

## 1.1 Background and Motivation
In modern software engineering, developer productivity is heavily impaired by cognitive fragmentation. The standard engineering workflow requires switching continuously across multiple specialized platforms: issue trackers like Jira or Linear for backlog grooming, communication hubs like Slack or Microsoft Teams for coordination, code hosting services like GitHub for repository tracking, and external artificial intelligence interfaces like ChatGPT for code explanations.

Studies in human-computer interaction reveal that context switching imposes a 20 to 30-minute cognitive penalty before a developer regains deep focus. Decisions agreed upon during instant messaging threads are frequently forgotten because converting a conversation into a structured task ticket requires navigating away, filling extensive forms, and tagging assignees. Similarly, when developers encounter cryptic stack traces or runtime failures, they must copy logs into separate chatbot windows without having contextual awareness of the project’s codebase or current sprint.

The motivation behind **DevFlow AI** is to build an autonomous, cohesive developer workspace that brings together project management, real-time team messaging, repository visibility, and artificial intelligence into a single unified dashboard. By embedding Google Gemini 2.5 Flash directly into the task lifecycle, requirements can be autonomously decomposed into prioritized tickets and imported into a Kanban board with a single click, drastically accelerating the path from ideation to code execution.

## 1.2 Problem Statement
Software development teams face significant friction and productivity loss due to tool sprawl across disjointed platforms (Jira, Slack, GitHub, Notion). Engineers waste valuable hours context-switching, manually transcribing discussion points into ticket backlogs, and manually planning sprint roadmaps. Existing project management suites lack native, bidirectional AI integration capable of turning high-level feature requirements into database-persisted tasks or diagnosing errors in place. DevFlow AI solves this by unifying real-time communication, Kanban task tracking, code visibility, and generative AI into an integrated, multi-tenant engineering platform.

## 1.3 Objectives
The primary objectives of this project are:
1. **To design and develop** an enterprise-grade developer collaboration platform unifying project tracking, messaging, and AI capabilities.
2. **To implement secure user authentication and authorization** using JSON Web Tokens (JWT), Bcrypt password hashing, and Role-Based Access Control (RBAC) across workspaces.
3. **To engineer a real-time event mesh** using WebSockets (Socket.io) supporting live chat broadcasting, workspace room isolation, and typing presence indicators.
4. **To provide a dynamic Jira-style Kanban board** with fluid drag-and-drop state manipulation powered by `@dnd-kit` across multi-stage workflows (`TODO`, `IN_PROGRESS`, `TESTING`, `DONE`).
5. **To integrate Google Gemini 2.5 Flash AI** for autonomous feature task decomposition, 1-click database task import, stack trace debugging, meeting summarization, and sprint roadmap planning.
6. **To architect a scalable relational database** using PostgreSQL and Prisma ORM supporting multi-tenancy, cascade deletions, and referential integrity.
7. **To containerize and orchestrate** the full application stack using Docker and Docker Compose for reproducible production deployment.

## 1.4 Scope and Limitations

*Table 1.1: Scope and Limitations*

| In Scope (Implemented Features) | Out of Scope (Future Work) |
| :--- | :--- |
| User registration, login, JWT session persistence, profile management | Direct payment gateway integration (Stripe / Razorpay) |
| Multi-tenant workspace creation, member invitations, and role management | Native mobile application (iOS/Android) |
| Project creation, deadline assignment, and workspace association | Voice and video calling mesh (WebRTC) |
| Interactive 4-column Kanban board with real-time drag-and-drop | Bidirectional GitHub webhooks for automatic PR merge trigger |
| Socket.io real-time chat with room isolation and typing indicators | AI model fine-tuning on proprietary private company repositories |
| Notification engine for assignment, due dates, and workspace alerts | Third-party OAuth providers (Google / GitHub SSO) |
| Gemini 2.5 Flash AI Center: Task generation, bug analysis, meeting summaries, sprint plans | Full-text search engine across chat history (Elasticsearch) |
| 1-click AI task importing directly into PostgreSQL Kanban database | Multi-region database replication and geo-distributed caching |
| GitHub public repository explorer (recent commits, issues, branches) | |
| Dashboard analytics with Recharts for task velocity and distribution | |
| Multi-container Docker Compose setup for PostgreSQL, API, and Frontend | |

## 1.5 Existing Systems / Similar Websites

*Table 1.2: Competitive Analysis of Existing Systems vs. DevFlow AI*

| Existing System | Key Features | Limitations / Gap Addressed by DevFlow AI |
| :--- | :--- | :--- |
| **Jira (Atlassian)** | Robust enterprise issue tracking, agile workflows, extensive reporting. | Extremely complex configuration, high pricing, slow UI rendering, no native conversational chat, AI features gated behind expensive add-ons with no direct code debugging. |
| **Slack (Salesforce)** | Industry standard team messaging, channels, direct messages, rich bot integrations. | Purely communication-focused; does not include native Kanban boards or project management without third-party app installations; lacks built-in code execution debugging. |
| **Linear** | Ultra-fast developer issue tracking, modern keyboard shortcuts, minimal UI. | Lacks a real-time team communication layer, lacks built-in meeting summarizer, and lacks embedded stack trace analyzer with code-fix generation. |
| **DevFlow AI (This Project)** | **Unified workspace combining Kanban boards, real-time Slack-style chat, GitHub visibility, and Gemini 2.5 Flash AI.** | **Closes the tool fragmentation gap: one interface where discussions instantly become tasks, features are broken down by AI in 1 click, and runtime errors are diagnosed alongside task tickets.** |

## 1.6 Target Users
DevFlow AI is designed for software development organizations, distributed remote teams, and academic project cohorts:
1. **Software Developers / Engineers**: View assigned tasks, drag tickets across Kanban columns, chat with teammates, paste stack traces to receive instant code fixes, and inspect GitHub commits without leaving the platform.
2. **Technical Leads & Scrum Masters**: Break down feature requirements into prioritized tasks using Gemini AI, generate sprint plans, track team velocity via interactive analytics, and monitor project deadlines.
3. **Product Managers**: Convert client meeting transcripts into executive summaries and action items, track overall milestone completion rates, and assign task priorities.
4. **Workspace Administrators**: Create organizational workspaces, invite members, manage project allocations, and configure platform settings.

## 1.7 Report Organization
The remainder of this report is organized as follows:
- **Chapter 2 (Requirements and Technology Stack)** details the functional and non-functional specifications, the complete technical stack with justification, and the development environment.
- **Chapter 3 (System Design)** describes the system architecture, component hierarchies, relational database schema, REST API design, wireframes, and security design.
- **Chapter 4 (Implementation)** details the directory structure, frontend and backend implementation, Prisma database models, authentication mechanisms, and external AI integration.
- **Chapter 5 (Testing and Results)** presents the testing approach, comprehensive test case matrices, API curl evidence, application screenshots, and objective evaluations.
- **Chapter 6 (Team Contribution)** documents team roles, individual responsibilities, version control contributions, and official declarations.
- **Chapter 7 (Conclusion and Future Scope)** summarizes the project outcomes, core learning insights, and future platform extensions.
- **Chapter 8 & 9 (References and Appendices)** provide academic citations, environment configuration examples, and selected source code listings.

---

\newpage

# 2. Requirements and Technology Stack

## 2.1 Functional Requirements

*Table 2.1: Functional Requirements Specification*

| ID | Requirement Description | User Role | Priority |
| :--- | :--- | :--- | :--- |
| **FR1** | User Registration & Authentication (Sign up, login with JWT generation, password encryption) | Visitor / Member | High |
| **FR2** | Workspace Management (Create workspace, edit metadata, invite members, assign roles) | Authenticated User | High |
| **FR3** | Project Lifecycle Management (Create project linked to workspace, set deadlines, track status) | Workspace Member | High |
| **FR4** | Kanban Task Board (Create, view, update, delete tasks; drag-and-drop between To Do, In Progress, Testing, Completed) | Workspace Member | High |
| **FR5** | Real-Time Team Chat (WebSocket chat channels scoped by workspace with live message broadcast) | Workspace Member | High |
| **FR6** | Ephemeral Presence & Typing Indicator (Broadcast active user typing indicators and socket status) | Workspace Member | Medium |
| **FR7** | AI Feature Task Generator (Decompose text feature prompt into structured JSON tasks with priorities) | Lead / Developer | High |
| **FR8** | 1-Click AI Task Importer (Batch persist selected AI-generated tasks directly into the project database) | Lead / Developer | High |
| **FR9** | AI Stack Trace & Bug Analyzer (Analyze error logs and code snippets to generate root cause and fixes) | Developer | High |
| **FR10** | AI Sprint Planner & Meeting Summarizer (Synthesize meeting notes into decisions; generate multi-week sprint plans) | Tech Lead / PM | Medium |
| **FR11** | Analytics & Productivity Dashboard (Visualize completion rates, task status distributions, priority charts) | Workspace Member | Medium |
| **FR12** | GitHub Integration (Fetch public repository branches, recent commit logs, and active issues) | Developer | Medium |
| **FR13** | Notification Engine (Alert users upon task assignment, approaching 24-hour deadlines, and invitations) | Workspace Member | Medium |

## 2.2 Non-Functional Requirements
1. **Responsiveness & Cross-Device Compatibility**: The user interface is built with Tailwind CSS v4 using responsive grid and flex layouts, ensuring flawless rendering on desktops, tablets, and mobile devices.
2. **Accessibility (WCAG AA Standards)**: Semantic HTML5 elements (`<nav>`, `<main>`, `<section>`), appropriate ARIA attributes for drag-and-drop handles (`@dnd-kit/core`), high contrast color ratios, and focus rings for keyboard navigation.
3. **Performance & Low Latency**: Fast page transitions via Next.js App Router and server rendering; sub-100ms real-time event delivery via WebSocket channels; client-side query caching and stale-while-revalidate policies using `@tanstack/react-query`.
4. **Security & Data Protection**:
   - Passwords hashed using `bcrypt` with 10 salt rounds before database persistence.
   - Stateless authentication via JSON Web Tokens (`jsonwebtoken`) signed with a cryptographically secure secret.
   - Authorization middleware verifying token authenticity on all protected REST endpoints and WebSocket handshakes.
   - Strict CORS policies restricting unauthorized cross-origin requests.
   - Parameterized queries enforced by Prisma ORM, entirely eliminating SQL injection vulnerabilities.
5. **Usability**: Clean dark-mode developer aesthetic inspired by modern tools (Vercel, Linear, GitHub), complete with optimistic UI updates and interactive toast notifications (`react-hot-toast`).
6. **Maintainability & Modularity**: Decoupled architecture separating client presentation, REST controllers, business services, and database data access layers.

## 2.3 Technology Stack

*Table 2.2: Full Stack Technology Matrix and Justification*

| Layer | Technology / Library | Version | Why It Was Chosen |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | Next.js (App Router, Turbopack) | 16.2.9 | Fast React server rendering, automated route code splitting, and zero-configuration developer tooling. |
| **UI Library** | React | 19.2.4 | Industry-standard declarative component architecture and enhanced state concurrency. |
| **Styling Engine** | Tailwind CSS | 4.0.0 | High-performance CSS engine for rapid, responsive UI development without runtime CSS overhead. |
| **Data Fetching / Cache** | `@tanstack/react-query` | 5.101.2 | Robust server-state caching, background revalidation, and seamless optimistic updates for Kanban mutations. |
| **Drag and Drop** | `@dnd-kit/core`, `@dnd-kit/sortable` | 6.3.1 | Accessible, performant, lightweight drag-and-drop primitives specifically optimized for multi-container Kanban boards. |
| **Visual Analytics** | Recharts | 3.9.2 | Composable, responsive SVG charting library for interactive velocity and task status visualizations. |
| **Icons & Feedback** | `lucide-react`, `react-hot-toast` | Latest | Crisp icon suite and non-blocking toast notifications for user interactions. |
| **Backend Runtime** | Node.js | 20+ / 24+ | Asynchronous, event-driven runtime ideal for concurrent I/O operations and WebSocket connections. |
| **Web Server Framework** | Express | 4.21.2 | Minimalist, unopinionated web framework for crafting structured RESTful API endpoints and middleware chains. |
| **Real-Time Mesh** | Socket.io / Socket.io-client | 4.8.3 | Low-latency, bidirectional WebSocket communication with room multiplexing and automatic fallback polling. |
| **Database** | PostgreSQL | 16.0 | Enterprise-grade, ACID-compliant relational database ensuring referential integrity and complex relational joins. |
| **Database ORM** | Prisma ORM (`@prisma/client`) | 6.16.2 | Type-safe database client, declarative schema modeling, and automated migrations. |
| **Authentication** | `jsonwebtoken`, `bcrypt` | 9.0.3 / 6.0.0 | Industry-standard token-based authentication and secure one-way password hashing. |
| **Artificial Intelligence** | Google Gemini 2.5 Flash (`@google/genai`)| 2.10.0 | Sub-second latency LLM reasoning, cost efficiency, and structured JSON output generation for developer workflows. |
| **DevOps / Containers** | Docker & Docker Compose | 3.8 Spec | Isolated multi-container deployment orchestrating PostgreSQL, Express backend, and Next.js frontend. |
| **Version Control** | Git & GitHub | Latest | Distributed version control, branch-based feature development, and issue tracking. |

## 2.4 Development Environment and Tools
- **Operating System**: Windows 11 Professional (x64)
- **Runtime Environment**: Node.js v24.16.0 / npm v10.x
- **Integrated Development Environment (IDE)**: Visual Studio Code with ESLint, Tailwind CSS IntelliSense, and Prisma extensions
- **Database Engine**: PostgreSQL 16 (Local service and Docker containerized)
- **API Testing Utilities**: Postman Desktop Client, cURL command line, isolated Node.js test execution scripts
- **Web Browsers for Testing**: Google Chrome (v131+), Mozilla Firefox (v132+), Microsoft Edge (Chromium)

---

\newpage

# 3. System Design

## 3.1 System Architecture
DevFlow AI implements a decoupled, multi-tier client-server architecture composed of five primary tiers:
1. **Presentation Tier (Client)**: A Next.js 16 single-page web application communicating over HTTPS/REST for data persistence and WSS/WebSockets for real-time events.
2. **Application Tier (Express & Socket.io)**: A Node.js backend acting as the API gateway. Express handles REST routes (`/api/auth`, `/api/workspaces`, `/api/projects`, `/api/tasks`, `/api/ai`), while the HTTP server attaches a Socket.io server instance for bidirectional message and presence propagation.
3. **Data Tier (PostgreSQL & Prisma)**: A PostgreSQL database storing relational models. The backend interacts through Prisma ORM using type-safe queries.
4. **AI Intelligence Tier (Google Gemini)**: Google’s Gemini 2.5 Flash API is invoked by backend controllers with domain prompts to generate tasks, diagnose bugs, and summarize discussions.
5. **External Integration Tier (GitHub API)**: Communicates with the GitHub REST API using personal access tokens to fetch repository metrics, recent commits, and issue trackers.

```
+-----------------------------------------------------------------------------------+
|                              CLIENT BROWSER (User)                                |
|   Next.js 16 (React 19) | Tailwind CSS v4 | TanStack Query | @dnd-kit | Socket.io |
+-----------------------------------------+-----------------------------------------+
                                          |
             HTTP / REST Calls (JSON)     |     Bidirectional WebSocket (Socket.io)
                                          v
+-----------------------------------------------------------------------------------+
|                            APPLICATION SERVER (Node.js)                           |
|                      Express 4.21 REST API & Socket.io 4.8                        |
|   +---------------------+   +-----------------------+   +---------------------+   |
|   |   Auth Middleware   |   |  Resource Controllers |   |  Socket Event Mesh  |   |
|   |  (JWT & Bcrypt)     |   | (Task/Proj/Workspace) |   | (Rooms & Presence)  |   |
|   +----------+----------+   +-----------+-----------+   +----------+----------+   |
+--------------|--------------------------|--------------------------|--------------+
               |                          |                          |
               |                          v                          |
               |                +-------------------+                |
               |                | Prisma Client ORM |                |
               |                +---------+---------+                |
               |                          |                          |
               v                          v                          v
+-----------------------------+ +--------------------+ +----------------------------+
|     EXTERNAL SERVICES       | |  POSTGRESQL 16 DB  | |     REAL-TIME CLIENTS      |
|  - Google Gemini 2.5 Flash  | |  (Multi-Tenant     | |  - Live Workspace Chat     |
|  - GitHub REST API          | |   Relational Data) | |  - Instant Notifications   |
+-----------------------------+ +--------------------+ +----------------------------+
```
*Figure 3.1: DevFlow AI System Architecture & Data Flow*

**Request Flow Explanation**: When a user creates or drags a task, the client dispatches an HTTP PUT request with the Bearer JWT to `/api/tasks/:id`. The Express authentication middleware verifies the token signature and extracts `userId`. The task controller executes a Prisma update against PostgreSQL. Upon successful database resolution, the response is returned to the client where React Query updates cache state optimistically. If an alert condition is triggered (such as task assignment), the server emits a WebSocket notification event to `user_{assigneeId}`, instantly updating the assignee’s badge without requiring a page refresh.

## 3.2 Frontend Design
The client application utilizes the Next.js App Router paradigm, featuring layout nesting and route protection.

*Table 3.1: Frontend Page Routing, Component Mapping, and State Scope*

| Page / Route | Main Components | State & Hooks Used |
| :--- | :--- | :--- |
| **`/login`**, **`/register`** | `LoginForm`, `RegisterForm`, `AuthCard` | `useState`, `useAuth`, `useRouter`, `react-hook-form` |
| **`/(app)/dashboard`** | `Sidebar`, `Header`, `StatCards`, `VelocityChart`, `ProjectProgressList` | `useQuery` (React Query), `useAuth`, Recharts state |
| **`/(app)/workspaces`** | `WorkspaceList`, `CreateWorkspaceModal`, `MemberAvatarStack` | `useQuery`, `useMutation`, `useState` |
| **`/(app)/projects`** | `ProjectCardGrid`, `CreateProjectModal`, `FilterBar` | `useQuery`, `useMutation`, `useState` |
| **`/(app)/projects/[projectId]`** | `KanbanBoard`, `KanbanColumn`, `TaskCard`, `TaskDetailsModal`, `@dnd-kit` Context | `useQuery`, `useMutation`, `useState`, `useSensors`, `@dnd-kit/core` drag events |
| **`/(app)/chat`** | `ChannelList`, `MessageThread`, `MessageInput`, `TypingIndicator` | `useState`, `useEffect`, `useRef`, Socket.io listeners |
| **`/(app)/ai`** | `TaskGeneratorTab`, `BugAnalyzerTab`, `MeetingSummaryTab`, `SprintPlannerTab` | `useState`, `useMutation`, `useQueryClient` |
| **`/(app)/github`** | `RepoSelector`, `CommitFeed`, `IssueList` | `useQuery`, `useState` |
| **`/(app)/notifications`** | `NotificationCenter`, `NotificationItem`, `FilterPills` | `useQuery`, `useMutation`, `socket.on("notification")` |

```
                                RootLayout (Providers: Auth, React Query, Toaster)
                                                    |
                       +----------------------------+----------------------------+
                       |                                                         |
                 Public Layout                                             Protected Layout
               (/login, /register)                                        (Header, Sidebar, UserContext)
                                                                                 |
           +--------------------+-------------------+--------------------+-------+--------------------+
           |                    |                   |                    |                            |
       Dashboard            Projects             Kanban Board          Chat Rooms                 AI Center
      (Analytics)          (Directory)       ([projectId] Board)     (Socket.io Mesh)         (Gemini 2.5 Flash)
           |                    |                   |                    |                            |
      Recharts Grid       ProjectCards       @dnd-kit Columns      MessageFeed & Input       1-Click Task Import
```
*Figure 3.2: Frontend Component Hierarchy & State Propagation Tree*

## 3.3 Database Design
The relational schema is defined using Prisma schema notation and mapped directly onto PostgreSQL 16. It enforces multi-tenancy and referential integrity using cascade deletion rules (`onDelete: Cascade`).

```
+------------------+          1:N          +------------------+
|       USER       |<--------------------->| WORKSPACE_MEMBER |
| id (UUID, PK)    |                       | id (UUID, PK)    |
| name, email      |                       | role, joinedAt   |
| password, avatar |                       +--------+---------+
+--------+---------+                                | N:1
         |                                          v
         | 1:N                             +------------------+
         +-------------------------------->|    WORKSPACE     |
         |                                 | id (UUID, PK)    |
         | 1:N                             | name, ownerId    |
         v                                 +--------+---------+
+------------------+                                | 1:N
|       TASK       |                                v
| id (UUID, PK)    | 1:N                   +------------------+
| title, priority  |<----------------------|     PROJECT      |
| status, dueDate  |                       | id (UUID, PK)    |
| projectId (FK)   |                       | name, deadline   |
| assignedToId(FK) |                       | workspaceId (FK) |
+------------------+                       +------------------+
```
*Figure 3.3: Entity-Relationship (ER) Schema Diagram*

*Table 3.2: Relational Database Schema & Model Definition*

| Model / Table | Primary Key | Key Fields & Data Types | Relationships & Purpose |
| :--- | :--- | :--- | :--- |
| **`User`** | `id` (UUID) | `name` (String), `email` (String, Unique), `password` (String), `role` (String), `avatar` (String), `createdAt` (DateTime) | Central identity model. Has many Workspaces, Tasks, Messages, Notifications, Activities. |
| **`Workspace`** | `id` (UUID) | `name` (String), `description` (String), `ownerId` (UUID) | Organizational tenant. Belongs to User (owner); has many Projects, Members, and Messages. |
| **`WorkspaceMember`** | `id` (UUID) | `userId` (UUID), `workspaceId` (UUID), `role` (String: "ADMIN", "MEMBER"), `joinedAt` (DateTime) | Junction table for workspace team membership and role management. Cascade deleted. |
| **`Project`** | `id` (UUID) | `name` (String), `description` (String), `status` (String), `deadline` (DateTime), `workspaceId` (UUID) | Project grouping under a workspace. Cascade deleted with Workspace; has many Tasks. |
| **`Task`** | `id` (UUID) | `title` (String), `description` (String), `status` ("TODO", "IN_PROGRESS", "TESTING", "DONE"), `priority` ("LOW", "MEDIUM", "HIGH"), `assignedToId` (UUID, Nullable), `projectId` (UUID), `dueDate` (DateTime) | Core Kanban work item. Linked to Project and User. Cascade deleted with Project. |
| **`Message`** | `id` (UUID) | `content` (String), `senderId` (UUID), `workspaceId` (UUID), `createdAt` (DateTime) | Persistent chat message record. Linked to Sender (User) and Workspace. |
| **`Notification`** | `id` (UUID) | `title` (String), `message` (String), `type` (String), `isRead` (Boolean), `userId` (UUID), `createdAt` (DateTime) | Alert record for task assignment and project deadlines. |
| **`Activity`** | `id` (UUID) | `action` (String), `userId` (UUID), `createdAt` (DateTime) | Audit log record tracking user actions across the platform. |

## 3.4 API Design

*Table 3.3: Core REST API Specification*

| Method | Endpoint | Description | Success Response | Error Responses |
| :--- | :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/register` | Register new user account | `201 Created` + User Object & JWT | `400 Bad Request` (Email taken) |
| **POST** | `/api/auth/login` | Authenticate user credentials | `200 OK` + User Object & JWT | `401 Unauthorized` (Invalid credentials) |
| **GET** | `/api/workspaces` | Get all workspaces user belongs to | `200 OK` + Workspace Array | `401 Unauthorized`, `500 Server Error` |
| **POST** | `/api/workspaces` | Create a new workspace | `201 Created` + Workspace Object | `400 Bad Request`, `401 Unauthorized` |
| **GET** | `/api/projects/workspace/:id` | Fetch all projects in a workspace | `200 OK` + Project Array | `404 Not Found`, `401 Unauthorized` |
| **POST** | `/api/projects` | Create project under a workspace | `201 Created` + Project Object | `400 Bad Request`, `401 Unauthorized` |
| **GET** | `/api/tasks/project/:id` | Fetch all tasks for Kanban board | `200 OK` + Task Array | `404 Not Found`, `401 Unauthorized` |
| **POST** | `/api/tasks` | Create individual task | `201 Created` + Task Object | `400 Validation Error` |
| **PUT** | `/api/tasks/:id` | Update task status, priority, or assignee | `200 OK` + Updated Task | `404 Not Found`, `500 Server Error` |
| **DELETE** | `/api/tasks/:id` | Delete task from project | `200 OK` + `{ success: true }` | `404 Not Found`, `500 Server Error` |
| **POST** | `/api/ai/generate-tasks` | Gemini AI task breakdown from prompt | `200 OK` + Task JSON Array | `400 Prompt required`, `500 AI Error` |
| **POST** | `/api/ai/import-tasks` | Batch persist AI tasks to project | `201 Created` + Imported Task Array | `400 Invalid body`, `500 Server Error` |
| **POST** | `/api/ai/explain-error` | Gemini AI stack trace & bug analysis | `200 OK` + Markdown Diagnosis | `400 Missing error`, `500 AI Error` |
| **POST** | `/api/ai/summarize-meeting` | Synthesize notes into action items | `200 OK` + Markdown Summary | `400 Missing notes`, `500 AI Error` |
| **GET** | `/api/dashboard/summary` | Aggregate analytics & velocity metrics | `200 OK` + Analytics Payload | `401 Unauthorized`, `500 Server Error` |

## 3.5 UI Design / Wireframes

```
+-----------------------------------------------------------------------------------+
|  [DevFlow AI]  Workspaces v   Projects v   Search...            (Bell)  (Avatar)  |
+-----------------------------------------------------------------------------------+
|  (Sidebar)   |  PROJECT: Cloud Platform Migration                [+ New Task]     |
|  - Dashboard |--------------------------------------------------------------------|
|  - Projects  |  [TO DO (4)]    | [IN PROGRESS (2)] | [TESTING (1)] | [DONE (8)]   |
|  - Kanban    |-----------------+-------------------+---------------+--------------|
|  - Chat      |  [Task #101]    |  [Task #98]       |  [Task #94]   |  [Task #89]  |
|  - AI Center |  Setup RDS DB   |  Dockerize API    |  Auth E2E Test|  Prisma Init |
|  - GitHub    |  Priority: High |  Priority: High   |  Priority: Med|  Priority: Low|
|  - Settings  |  Assignee: John |  Assignee: Alice  |  Assignee: Bob|  Assignee: You|
|              |                 |                   |               |              |
|              |  [Task #102]    |  <-- Drag Card -->|               |              |
|              |  Next.js Layout |                   |               |              |
+-----------------------------------------------------------------------------------+
```
*Figure 3.4: Jira-Style Drag-and-Drop Kanban Board Layout*

```
+-----------------------------------------------------------------------------------+
|  (Sidebar)   |  GEMINI 2.5 FLASH AI CENTER                                        |
|  - Dashboard |--------------------------------------------------------------------|
|  - Projects  |  [Task Generator]  [Bug Analyzer]  [Meeting Notes]  [Sprint Plan]  |
|  - Kanban    |--------------------------------------------------------------------|
|  - Chat      |  Feature Requirement Prompt:                                       |
|  - AI Center |  [ Build JWT authentication with refresh tokens and rate limit  ]  |
|  - GitHub    |  Target Project: [ DevFlow Core Backend v ]       [Generate Tasks] |
|              |--------------------------------------------------------------------|
|              |  Generated Actionable Tasks:                                       |
|              |  [x] 1. Create RefreshToken database model with cascade deletion   |
|              |  [x] 2. Implement /api/auth/refresh endpoint with token validation |
|              |  [x] 3. Configure Redis / In-memory express rate limiting sliding  |
|              |  [x] 4. Update Next.js Axios interceptor for transparent renewal   |
|              |                                                                    |
|              |  Selected: 4 Tasks        [Import Selected Tasks to Kanban Board]  |
+-----------------------------------------------------------------------------------+
```
*Figure 3.5: Gemini AI Center & 1-Click Task Import Wireframe*

## 3.6 Security and Validation Design
1. **Password Encryption**: All user passwords are encrypted using `bcrypt.hash(password, 10)` before insertion into PostgreSQL. Plaintext passwords never touch database logs or responses.
2. **Stateless JWT Guard**: Upon successful login, the server generates a token signed with `JWT_SECRET` containing `{ userId: user.id, email: user.email }`. Client requests send this via the `Authorization: Bearer <token>` header, verified through `authMiddleware.js`.
3. **Environment Security**: All sensitive keys (`DATABASE_URL`, `JWT_SECRET`, `GEMINI_API_KEY`, `GITHUB_TOKEN`) are isolated in server `.env` files and omitted from version control using `.gitignore`.
4. **Input Sanitization & Schema Safety**: Controller endpoints validate required fields before delegating to Prisma. Prisma automatically parameterizes SQL statements, mitigating SQL injection risks.
5. **AI Prompt Injection Guarding**: Prompts dispatched to Gemini 2.5 Flash are wrapped in rigid system instructions forcing strict JSON syntax outputs and sanitized fallback handlers.

---

\newpage

# 4. Implementation

## 4.1 Project Structure
DevFlow AI is organized into a clean multi-tier monorepo structure separating the Express backend and Next.js frontend:

```text
devflow-ai/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma           # Relational PostgreSQL models and migrations
│   ├── src/
│   │   ├── controllers/            # Route business logic (Auth, Task, Workspace, AI, etc.)
│   │   │   ├── aiController.js     # Gemini 2.5 Flash task generation & bug diagnosis
│   │   │   ├── authController.js   # User registration, login, and token issuance
│   │   │   ├── dashboardController.js # Aggregated metrics and Recharts payload builder
│   │   │   ├── taskController.js   # CRUD operations and Kanban status mutations
│   │   │   └── workspaceController.js # Multi-tenancy and workspace memberships
│   │   ├── lib/
│   │   │   └── prisma.js           # Singleton Prisma client instance
│   │   ├── middleware/
│   │   │   └── authMiddleware.js   # JWT authentication verification guard
│   │   ├── routes/                 # Express router declarations
│   │   ├── services/
│   │   │   └── geminiService.js    # Google GenAI SDK initialization
│   │   ├── app.js                  # Express middleware configuration & route mounting
│   │   └── server.js               # HTTP & Socket.io server entry point
│   ├── Dockerfile                  # Production container definition for backend
│   └── package.json
│
├── frontend/
│   ├── app/
│   │   ├── (app)/                  # Protected layout with sidebar navigation
│   │   │   ├── ai/page.js          # Gemini AI Center interface
│   │   │   ├── chat/page.js        # Real-time team messaging channels
│   │   │   ├── dashboard/page.js   # Velocity analytics and summary metrics
│   │   │   ├── github/page.js      # GitHub commit and issue tracker
│   │   │   ├── notifications/page.js# Real-time alerts and assignment feeds
│   │   │   ├── projects/           # Projects list & [projectId] Kanban board
│   │   │   │   └── [projectId]/page.js # @dnd-kit interactive Kanban board
│   │   │   └── workspaces/page.js  # Workspace management directory
│   │   ├── login/page.js           # Authentication login portal
│   │   ├── register/page.js        # User account registration portal
│   │   └── layout.js               # Root HTML layout with query & auth providers
│   ├── components/                 # Modular UI components (Kanban, Modals, Cards)
│   ├── context/
│   │   └── AuthContext.js          # Client-side user session & token state
│   ├── services/                   # Axios API service clients & Socket.io client
│   ├── Dockerfile                  # Multi-stage production container for Next.js
│   └── package.json
│
├── docker-compose.yml              # PostgreSQL + Backend + Frontend multi-container config
└── README.md                       # Comprehensive setup guide & documentation
```

## 4.2 Frontend Implementation
The frontend is built with Next.js 16 App Router using client-side React 19 hooks and `@tanstack/react-query` for server state management.

### Kanban Board Drag-and-Drop Implementation
The Kanban board utilizes `@dnd-kit/core` with `PointerSensor` configuration. When a user drags a task card across columns, `onDragEnd` detects the drop container and triggers an optimistic status update:

```javascript
// Sample snippet from frontend/app/(app)/projects/[projectId]/page.js
const handleDragEnd = async (event) => {
  const { active, over } = event;
  if (!over) return;
  const taskId = active.id;
  const newStatus = over.id; // Target column status: 'TODO', 'IN_PROGRESS', 'TESTING', 'DONE'

  // Optimistic UI mutation using React Query
  updateTaskMutation.mutate({
    id: taskId,
    status: newStatus
  });
};
```

### Real-Time Socket.io Connection Hook
WebSocket events are established within `useEffect` inside `chat/page.js`, binding listeners for message arrivals and typing indicators:

```javascript
// Sample snippet from frontend/app/(app)/chat/page.js
useEffect(() => {
  if (!selectedWorkspaceId) return;
  socket.emit("joinWorkspace", selectedWorkspaceId);

  socket.on("newMessage", (message) => {
    setMessages((prev) => [...prev, message]);
  });

  socket.on("userTyping", ({ userName }) => setTypingUser(userName));
  socket.on("userStopTyping", () => setTypingUser(null));

  return () => {
    socket.emit("leaveWorkspace", selectedWorkspaceId);
    socket.off("newMessage");
  };
}, [selectedWorkspaceId]);
```

## 4.3 Backend Implementation
The backend initializes Express and attaches Socket.io to the underlying Node.js HTTP server.

```javascript
// backend/src/server.js
const app = require("./app");
const http = require("http");
const { Server } = require("socket.io");
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

io.on("connection", (socket) => {
  socket.on("joinWorkspace", (workspaceId) => socket.join(workspaceId));
  socket.on("sendMessage", async (data) => {
    const message = await prisma.message.create({
      data: { content: data.content, workspaceId: data.workspaceId, senderId: data.senderId },
      include: { sender: { select: { id: true, name: true, avatar: true } } }
    });
    io.to(data.workspaceId).emit("newMessage", message);
  });
});
server.listen(5000);
```

## 4.4 Database Implementation
Prisma ORM abstracts database operations with strict type safety. The following excerpt demonstrates creating a project with relational workspace binding and retrieving tasks ordered by priority:

```javascript
// Example Prisma query in taskController.js
const tasks = await prisma.task.findMany({
  where: { projectId: req.params.projectId },
  include: {
    assignedTo: { select: { id: true, name: true, email: true, avatar: true } }
  },
  orderBy: { createdAt: "desc" }
});
```

## 4.5 Authentication and Authorisation
Authentication follows the Bearer token pattern. During registration or login, passwords are verified and tokens issued:

```javascript
// backend/src/controllers/authController.js
const token = jwt.sign(
  { userId: user.id, email: user.email },
  process.env.JWT_SECRET,
  { expiresIn: "7d" }
);
res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
```

Protected routes pass through `authMiddleware.js`, verifying the token header and binding `req.user`.

## 4.6 Version Control and Deployment

*Table 4.1: Version Control and Deployment Configuration*

| Item | Details |
| :--- | :--- |
| **Repository** | Git version controlled repository (`devflow-ai`) |
| **Branching Strategy** | Feature-branch workflow (`main`, `feature/kanban-dnd`, `feature/gemini-ai`) |
| **Local Orchestration** | Docker Compose (`docker compose up --build -d`) |
| **Cloud Hosting (Planned/Ready)** | Backend on AWS EC2 / ECS Fargate; Database on AWS RDS PostgreSQL 16; Frontend on Vercel / AWS Amplify |
| **Local Run Commands** | Backend: `cd backend && npm run dev`<br>Frontend: `cd frontend && npm run dev` |

## 4.7 Use of AI Tools and External Help

*Table 4.2: Use of AI Tools and External References*

| Tool / Source | Used For | Extent |
| :--- | :--- | :--- |
| **Google Gemini 2.5 Flash SDK** | Task decomposition, bug diagnosis, sprint plan generation | Core AI platform feature |
| **`@dnd-kit` Documentation** | Drag-and-drop collision detection patterns & sensors | Implementation reference |
| **Tailwind CSS Documentation** | Modern flexbox/grid layout and dark theme palette design | Styling reference |
| **Prisma Documentation** | Relation configuration, cascade delete syntax | Database schema design |

## 4.8 Challenges Faced and Solutions

*Table 4.3: Key Engineering Challenges Encountered and Solutions*

| Challenge | How It Was Solved |
| :--- | :--- |
| **LLM Output Formatting Unpredictability**: AI models occasionally return markdown code blocks (` ```json `) instead of raw JSON arrays. | Built a resilient regex sanitizer in `aiController.js` stripping markdown backticks before `JSON.parse()`, paired with a structured fallback engine to prevent server crashes. |
| **Real-Time Cross-Workspace Message Leaking**: Ensuring chat messages are isolated to specific workspaces. | Utilized Socket.io `socket.join(workspaceId)` rooms; messages are saved to PostgreSQL first and emitted strictly to `io.to(workspaceId)`. |
| **Kanban Drag-and-Drop Column Reordering**: State synchronization issues when dropping cards across empty columns. | Integrated `@dnd-kit/core` with `pointerWithin` and `rectIntersection` collision algorithms, backed by React Query mutations with optimistic cache updates. |
| **Relational Data Integrity on Deletion**: Deleting a project leaving orphaned tasks or notifications. | Implemented declarative `onDelete: Cascade` rules across all foreign keys in `schema.prisma`. |

---

\newpage

# 5. Testing and Results

## 5.1 Testing Approach
The platform was validated through a rigorous multi-tier testing methodology:
1. **API Integration Testing**: Evaluated all REST endpoints via automated cURL scripts and Postman, validating status codes (`200`, `201`, `400`, `401`, `404`) and payload schemas.
2. **Database Integrity Testing**: Verified relational cascades, foreign key constraints, and unique indexes directly in PostgreSQL.
3. **Real-Time WebSocket Validation**: Simulated multi-client concurrency using separate browser sessions to confirm message isolation and typing broadcast.
4. **AI Robustness Testing**: Tested prompt variations, invalid error inputs, and boundary conditions to ensure the fallback generator maintains system availability.

## 5.2 Test Cases

*Table 5.1: Comprehensive Functional Test Case Execution Matrix*

| Test ID | Requirement | Test Description | Input Data | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **T1** | FR1 | Register with valid credentials | `{ name: "Alice", email: "alice@nitw.ac.in", password: "Password123!" }` | `201 Created` + JWT token | User created with encrypted password | **PASS** |
| **T2** | FR1 | Register with existing email | Existing email | `400 Bad Request` ("User already exists") | Rejected with descriptive error | **PASS** |
| **T3** | FR1 | Login with incorrect password | Valid email, wrong password | `401 Unauthorized` ("Invalid credentials") | Access denied | **PASS** |
| **T4** | FR2 | Create new Workspace | `{ name: "DevFlow Team", description: "Core Workspace" }` | `201 Created` + Workspace Object | Workspace created; owner assigned | **PASS** |
| **T5** | FR3 | Create Project with deadline | `{ name: "Core API", workspaceId: "<UUID>", deadline: "2026-12-01" }` | `201 Created` | Project linked to workspace | **PASS** |
| **T6** | FR4 | Drag task from TODO to IN_PROGRESS | `PUT /api/tasks/:id` with `{ status: "IN_PROGRESS" }` | `200 OK`; Task status updated | Column position moves instantly | **PASS** |
| **T7** | FR5 | Real-time chat message broadcast | Send message via socket in Workspace A | Message arrives only in Workspace A | Emitted to room with zero leakage | **PASS** |
| **T8** | FR7 | Gemini AI Task Decomposition | Prompt: "Implement OAuth2 flow" | `200 OK` + 4-8 JSON task objects | Returned 5 structured tasks with priorities | **PASS** |
| **T9** | FR8 | 1-Click AI Task Importer | Batch array of 4 generated tasks | `201 Created` (4 tasks inserted) | All tasks visible on Kanban board | **PASS** |
| **T10** | FR9 | Gemini Stack Trace Analysis | Input Node.js `EADDRINUSE: port 5000` | Structured root cause & code fix | Accurate root cause and solution returned | **PASS** |

## 5.3 API Testing Evidence

### 1. User Authentication (Registration)
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Developer One","email":"dev1@nitw.ac.in","password":"password123"}'
```
**Response (`201 Created`):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "e9b21f8a-40a8-4c91-b3b4-123456789abc",
    "name": "Developer One",
    "email": "dev1@nitw.ac.in",
    "role": "MEMBER"
  }
}
```

### 2. Gemini AI Task Generation
```bash
curl -X POST http://localhost:5000/api/ai/generate-tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"prompt":"Build secure REST API authentication with JWT and Bcrypt"}'
```
**Response (`200 OK`):**
```json
{
  "taskList": [
    {
      "title": "Configure Prisma User Schema and Password Fields",
      "description": "Add email, password hash, and role fields to User model in schema.prisma",
      "priority": "HIGH"
    },
    {
      "title": "Implement Bcrypt Password Hashing Utility",
      "description": "Hash passwords with 10 salt rounds on registration and implement compare function",
      "priority": "HIGH"
    },
    {
      "title": "Build JWT Token Generation & Verification Middleware",
      "description": "Sign payload on login and create authGuard middleware checking Authorization header",
      "priority": "MEDIUM"
    }
  ]
}
```

## 5.4 Screenshots of the Application
*(Refer to figures in Chapter 3 and live application interface)*
- **Figure 5.1: Authentication Portal** — Clean dark-themed sign-in and account registration screens with client-side form validation.
- **Figure 5.2: Analytics Dashboard** — Executive overview showing active projects, overall completion percentage, Recharts task status breakdown (To Do, In Progress, Testing, Done), and priority distribution.
- **Figure 5.3: Jira-Style Kanban Board** — Interactive 4-column board displaying task cards with priority badges, assignee avatars, and smooth `@dnd-kit` drag-and-drop animation.
- **Figure 5.4: Real-Time Team Chat** — Slack-style channels scoped by workspace with live message feed, active sender metadata, and real-time typing indicators.
- **Figure 5.5: Gemini AI Center (Task Generator)** — Feature requirement prompt input returning structured tasks with a 1-click button to batch-import directly into the Kanban board.
- **Figure 5.6: Gemini Bug & Stack Trace Analyzer** — Error input console returning formatted markdown root-cause analysis, code fixes, and prevention best practices.
- **Figure 5.7: GitHub Explorer** — Repository overview displaying live commit history, active branches, and issue tracking.

## 5.5 Results and Discussion

*Table 5.2: Project Objectives Evaluation and Status Matrix*

| Objective from Section 1.3 | Status | Remarks |
| :--- | :---: | :--- |
| 1. Full-Stack Developer Platform | **Fully Met** | Next.js 16 frontend and Express backend fully integrated and functional. |
| 2. Secure JWT & RBAC Authentication | **Fully Met** | Bcrypt password hashing, JWT stateless authorization, and protected routes implemented. |
| 3. Real-Time WebSocket Mesh | **Fully Met** | Socket.io room isolation, live messaging, and typing indicator broadcast working. |
| 4. Jira-Style Kanban Board | **Fully Met** | 4-column workflow with smooth drag-and-drop powered by `@dnd-kit`. |
| 5. Gemini 2.5 Flash AI Center | **Fully Met** | Task generation, 1-click import, error diagnosis, and meeting summarization implemented. |
| 6. Scalable PostgreSQL Database | **Fully Met** | Prisma schema with complete relational foreign keys and cascade deletions. |
| 7. Docker Multi-Container Deploy | **Fully Met** | Docker Compose orchestration for PostgreSQL, Backend, and Frontend verified. |

## 5.6 Known Issues
1. **GitHub OAuth Scope**: Current repository integration relies on personal access tokens rather than a full GitHub OAuth App flow.
2. **Offline Mode**: Drag-and-drop state updates require active network connectivity; offline IndexedDB synchronization is not currently supported.
3. **File Attachments in Chat**: Real-time chat currently supports text messages; media file upload in chat is scheduled for the next release.

---

\newpage

# 6. Team Contribution

*(For individual submissions, this section records individual stewardship; for teams, replace with member details.)*

## 6.1 Team Details

| Name | Roll No. | Role | Email |
| :--- | :--- | :--- | :--- |
| **[Student Name 1]** | [Roll No. 1] | **Full Stack Architecture, Backend & AI Services** | [student1@nitw.ac.in] |
| **[Student Name 2]** *(if team)* | [Roll No. 2] | **Frontend UI, Kanban Board & Real-Time Chat** | [student2@nitw.ac.in] |

## 6.2 Individual Contributions

| Member | Modules / Features Built | Report Sections Written | Commits / PRs |
| :--- | :--- | :--- | :--- |
| **[Student Name 1]** | Express API setup, Prisma schema, PostgreSQL setup, JWT Auth, Gemini 2.5 Flash AI integration, Docker Compose | Chapters 1, 2, 3, 4 | Initial backend setup, AI controllers, Docker configuration |
| **[Student Name 2]** | Next.js App Router UI, `@dnd-kit` Kanban board, Socket.io chat client, Recharts analytics, styling | Chapters 5, 6, 7, 8 | Frontend UI, Kanban components, integration testing |

## 6.3 Collaboration Approach
Development followed an agile Git-feature workflow. The project was maintained on GitHub with clear separation of frontend and backend directories. Team members synchronized via scheduled standups, used an issue board for milestone tracking, and conducted code reviews before merging pull requests into the `main` branch.

## 6.4 Team Declaration
We confirm that the work presented in this report is our original implementation, and all team contributions listed above are accurate.

<br><br>

| Student Name | Signature | Date |
| :--- | :--- | :--- |
| **[Student Name 1]** | _______________________ | [DD/MM/YYYY] |
| **[Student Name 2]** | _______________________ | [DD/MM/YYYY] |

---

\newpage

# 7. Conclusion and Future Scope

## 7.1 Conclusion
DevFlow AI successfully demonstrates the design and implementation of an autonomous developer collaboration platform that unifies project management, real-time messaging, and applied artificial intelligence. By integrating an interactive Jira-style Kanban board, a Slack-style WebSocket communication engine, and Google Gemini 2.5 Flash, the platform eliminates the productivity penalty of tool switching. The project reinforced vital full stack engineering concepts including relational data modeling with Prisma, stateless JWT authorization, event-driven WebSocket architectures, optimistic frontend mutations with React Query, and containerized deployment with Docker.

## 7.2 Learning Outcomes
1. **Architectural Mastery of Full Stack Systems**: Designed a decoupled, production-grade application separating a Next.js 16 server-rendered frontend from an asynchronous Express REST & WebSocket server.
2. **Relational Schema Modeling & Referential Integrity**: Mastered Prisma ORM with PostgreSQL, structuring multi-tenant workspaces, cascade deletions, and relational foreign keys.
3. **Real-Time Event-Driven Engineering**: Gained deep practical expertise in WebSockets using Socket.io, multiplexing rooms by workspace, and handling ephemeral presence states.
4. **Applied Generative AI Engineering**: Integrated the Gemini 2.5 Flash SDK, mastered structured prompt engineering for reliable JSON generation, and connected AI output directly to database transactions.
5. **Modern Frontend & Drag-and-Drop UX**: Implemented complex collision detection and accessible drag-and-drop interactions with `@dnd-kit`, combined with optimistic server caching using `@tanstack/react-query`.

## 7.3 Future Scope
1. **Bidirectional GitHub Webhooks**: Automatically transition Kanban tickets from "In Progress" to "Testing" or "Done" upon PR creation and merge events.
2. **Voice & Video Collaboration Mesh**: Embed WebRTC-based voice huddles directly inside workspace chat channels.
3. **Role-Based Fine-Grained Permissions**: Extend workspace permissions to include custom guest, viewer, and external contractor roles.
4. **Automated CI/CD Pipeline**: Implement GitHub Actions workflows for automated linting, test execution, and zero-downtime deployment to AWS ECS Fargate.

---

\newpage

# 8. References

1. Vercel Inc., "Next.js Documentation and App Router Architecture," Next.js Docs, 2026. [Online]. Available: https://nextjs.org/docs.
2. React Core Team, "React 19 Reference Documentation," react.dev, 2026. [Online]. Available: https://react.dev.
3. Prisma Inc., "Prisma ORM: Next-generation Node.js and TypeScript ORM," Prisma Docs, 2026. [Online]. Available: https://www.prisma.io/docs.
4. Socket.io, "Socket.io: Bidirectional and low-latency communication for every platform," Socket.io Docs, 2026. [Online]. Available: https://socket.io/docs.
5. Google Cloud, "Google GenAI SDK and Gemini 2.5 Flash Technical Documentation," Google AI for Developers, 2026. [Online]. Available: https://ai.google.dev/gemini-api/docs.
6. C. Petit, "dnd kit: A modern, lightweight, performant, and accessible drag & drop toolkit for React," dndkit.com, 2026. [Online]. Available: https://dndkit.com.
7. Tailwind Labs, "Tailwind CSS v4 Documentation," tailwindcss.com, 2026. [Online]. Available: https://tailwindcss.com/docs.
8. PostgreSQL Global Development Group, "PostgreSQL 16.0 Documentation," postgresql.org, 2026. [Online]. Available: https://www.postgresql.org/docs/16/index.html.

---

\newpage

# 9. Appendices

## Appendix A: Local Setup and Environment Configuration
To run DevFlow AI locally, clone the repository and configure the environment files:

### Backend `.env` (`backend/.env`):
```ini
DATABASE_URL="postgresql://postgres:password@localhost:5432/devflow"
JWT_SECRET="your_jwt_secret_key"
PORT=5000
GEMINI_API_KEY="your_gemini_api_key"
GITHUB_TOKEN="your_github_token"
```

### Frontend `.env.local` (`frontend/.env.local`):
```ini
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

### Startup Commands:
```bash
# Start Backend
cd backend && npm install && npx prisma db push && npm run dev

# Start Frontend (in separate terminal)
cd frontend && npm install && npm run dev
```

## Appendix B: Selected Source Code Listings

### Backend Gemini AI Controller (`backend/src/controllers/aiController.js` Excerpt):
```javascript
const generateTasks = async (req, res) => {
  try {
    const { prompt } = req.body;
    const systemPrompt = `You are a Principal Software Architect.
Given this feature requirement: "${prompt}"
Break this down into 4-8 actionable, production-ready developer implementation tasks.
Output strictly in valid JSON format as an array of objects:
[{"title": "Task title", "description": "Instructions", "priority": "HIGH"}]
Return ONLY raw JSON without markdown code blocks.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: systemPrompt,
    });
    let cleaned = (response.text || "").trim().replace(/^```json\s*/, "").replace(/\s*```$/, "");
    const parsedTasks = JSON.parse(cleaned);
    res.json({ taskList: parsedTasks });
  } catch (error) {
    res.status(500).json({ message: "Failed to generate tasks via AI" });
  }
};
```

---
*End of Project Report — DevFlow AI*
