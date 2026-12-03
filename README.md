# SupportDesk Monorepo

SupportDesk web application combining Frontend UI, Mobile client, and Backend API services in a unified repository.

## Directory Structure
- `apps/api/`: Express API server and backend logic
- `apps/web/`: React + Vite web application
- `apps/mobile/`: Expo mobile application
- `agents/`: AI agents configuration
- `automation/n8n/`: Workflow JSON exports
- `postman/`: API collections and environments
- `infra/`: Docker and deployment files
- `docs/`: Project documentation and Prompt Journal
- `.github/workflows/`: CI/CD automation pipelines

## Setup Instructions
1. Copy `.env.example` to `apps/api/.env`, then set `DATABASE_URL` to the PostgreSQL database used by Prisma. The default local database is `supportdesk` on port `5432` (see `docker-compose.yml`).
2. After changing `apps/api/prisma/schema.prisma`, regenerate the Prisma Client from `apps/api` with `npx prisma generate`.
3. Install dependencies and run development servers as instructed in module readmes.
## Running with Docker (Docker Compose)

You can run the full SupportDesk stack (`web`, `api`, and `postgres`) locally using Docker Compose.

### Services & Ports

| Service | Container | Host Port | Description |
| :--- | :--- | :--- | :--- |
| `web` | `supportdesk-web-1` | `5173` | React/Vite frontend served via Nginx (`http://localhost:5173`) |
| `api` | `supportdesk-api-1` | `3000` | Express/TypeScript REST API (`http://localhost:3000`) |
| `postgres` | `supportdesk_postgres` | `5432` | PostgreSQL 16 database with persistent named volume |

### 1. Configure Environment Variables

Copy `.env.example` to `.env` in the repository root and update the values if needed:

```bash
cp .env.example .env