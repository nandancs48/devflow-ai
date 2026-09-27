# 🚀 DevFlow AI - Autonomous Developer Collaboration Platform

> An enterprise-grade developer workspace combining the power of **GitHub**, **Jira**, **Notion**, and **Slack**, supercharged with **Gemini 2.5 Flash AI**.

---

## 🌟 Overview

**DevFlow AI** unites fragmented developer workflows into a single cohesive interface:
- **Workspaces & Multi-Tenancy**: Organization-level isolation, RBAC, and team invitations.
- **Jira-Style Kanban Board**: 4-column workflow (**To Do**, **In Progress**, **Testing**, **Completed**) with smooth drag-and-drop powered by `@dnd-kit`.
- **Real-Time Mesh (Slack Channels)**: WebSocket communication built on **Socket.io** with live message broadcasting, typing indicators, and team presence.
- **Smart Notification Engine**: Real-time alerts for task assignments, approaching deadlines (24-hour auto-detection), invitations, and unread filtering.
- **Gemini 2.5 Flash AI Center**:
  - **Task Generator & 1-Click Importer**: Natural language feature prompts decomposed into actionable tasks with priority tags and direct Kanban board import.
  - **Bug & Stack Trace Analyzer**: Automated root cause analysis, code fixes, and prevention guidelines.
  - **Smart Meeting Summarizer**: Synthesizes notes and transcripts into executive summaries, decisions, and action items.
  - **Agile Sprint Planner**: Week-by-week sprint roadmaps with milestone deliverables and risk mitigation.
- **Analytics & Velocity Dashboard**: Interactive Recharts visualizations tracking completion rates, status distributions, and team velocity.
- **GitHub Integration**: Repository explorer, recent commit activity, and open issue tracker.
- **Production-Ready Multi-Container Architecture**: Docker, Docker Compose, and comprehensive AWS deployment specifications (EC2, ECS, RDS, ALB, SSL).

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4, `@tanstack/react-query`, `@dnd-kit`, `recharts`, `lucide-react`, `react-hot-toast` |
| **Backend** | Node.js, Express, Socket.io (WebSocket), Prisma ORM, JSON Web Tokens (JWT), Bcrypt |
| **Database** | PostgreSQL 16 (Cascade deletion, indexing, relations) |
| **Artificial Intelligence** | Google Gemini 2.5 Flash (`@google/genai`) |
| **DevOps & Infrastructure** | Docker, Docker Compose, AWS EC2, AWS ECS Fargate, AWS RDS, AWS ALB, Nginx, Let's Encrypt |

---

## 📂 Project Structure

```text
devflow-ai/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma           # Prisma PostgreSQL schema & relations
│   ├── src/
│   │   ├── controllers/            # Controllers (Auth, Workspace, Project, Task, Chat, AI, Notification, GitHub)
│   │   ├── middleware/             # JWT auth guard, file upload
│   │   ├── routes/                 # REST routes
│   │   ├── services/               # Gemini AI, notifications, activities
│   │   ├── app.js                  # Express application setup
│   │   └── server.js               # HTTP & Socket.io server entry
│   ├── Dockerfile                  # Production backend container
│   └── package.json
│
├── frontend/
│   ├── app/
│   │   ├── (app)/                  # Protected application shell
│   │   │   ├── ai/                 # Gemini AI Center
│   │   │   ├── chat/               # Slack-style real-time channels
│   │   │   ├── dashboard/          # Analytics & metrics
│   │   │   ├── github/             # GitHub repository explorer
│   │   │   ├── notifications/      # Notification center
│   │   │   ├── projects/           # Projects directory & [projectId] Kanban board
│   │   │   ├── settings/           # Profile & platform preferences
│   │   │   ├── tasks/              # Global tasks directory
│   │   │   └── workspaces/         # Workspaces directory & details
│   │   ├── login/                  # Auth login
│   │   ├── register/               # Auth registration
│   │   └── layout.js               # Root layout & providers
│   ├── components/                 # Reusable UI, Kanban, modals, dropdowns
│   ├── context/                    # AuthContext (state & session management)
│   ├── services/                   # Axios API services & Socket.io client
│   ├── Dockerfile                  # Multi-stage Next.js production container
│   └── package.json
│
├── docker-compose.yml              # PostgreSQL + Backend + Frontend orchestration
└── AWS_DEPLOYMENT_GUIDE.md         # Full AWS production deployment handbook
```

---

## ⚡ Quick Start Guide (Local Development)

### 1. Prerequisites
- Node.js 20+
- PostgreSQL 14+ running locally (or via Docker)
- Git

### 2. Configure Backend
```bash
cd backend

# Install dependencies
npm install

# Configure environment variables in backend/.env
# Example:
DATABASE_URL="postgresql://postgres:password@localhost:5432/devflow"
JWT_SECRET="devflow_jwt_secret_key"
PORT=5000
GEMINI_API_KEY="your_gemini_api_key"
GITHUB_TOKEN="your_github_token"

# Sync Prisma Schema with Database
npx prisma db push

# Start Backend Server (with nodemon)
npm run dev
```
Backend runs on `http://localhost:5000`.

### 3. Configure Frontend
```bash
cd frontend

# Install dependencies
npm install

# Configure environment variables in frontend/.env.local
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000

# Start Frontend Development Server
npm run dev
```
Frontend runs on `http://localhost:3000`.

---

## 🐳 Docker Deployment (1-Command Launch)

You can launch the entire stack (PostgreSQL, Express Backend, Next.js Frontend) with a single command:

```bash
docker compose up --build -d
```

- **Frontend**: `http://localhost:3000`
- **Backend API**: `http://localhost:5000/api`
- **PostgreSQL**: `localhost:5432`

To stop the containers:
```bash
docker compose down
```

---

## ☁️ AWS Production Deployment

Refer to the complete, step-by-step guide in [AWS_DEPLOYMENT_GUIDE.md](./AWS_DEPLOYMENT_GUIDE.md):
- **Option 1**: Fast EC2 Deployment with Docker Compose & Nginx Reverse Proxy with Let's Encrypt SSL.
- **Option 2**: Enterprise Scalable AWS Architecture with ECS Fargate, AWS RDS PostgreSQL, Application Load Balancer with WebSocket support, and Route 53.

---

## 🧪 Verification & Automated Testing

DevFlow AI includes isolated end-to-end integration test suites:

```bash
# Test Phase 1 (Auth, Workspaces, Projects)
node scratch/test_phase1.js

# Test Phase 2 (Tasks, Drag & Drop, Dashboard Analytics)
node scratch/test_phase2.js

# Test Phase 3 (Real-time Socket.io Chat, Notification Center)
node scratch/test_phase3.js

# Test Phase 4 (Gemini AI Task Generation, Bug Analysis, Meeting Summarizer)
node scratch/test_phase4.js

# Frontend Next.js Production Build
cd frontend && npm run build
```

---

## 📄 License
ISC License © 2026 DevFlow AI Team.
