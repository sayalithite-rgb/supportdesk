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
## Docker (local setup)

### Prerequisites
- Docker Desktop (Compose v2)

### Setup
```bash
copy .env.example .env      # Windows (Mac/Linux: cp)
# .env mein POSTGRES_PASSWORD aur JWT_SECRET ki real values daalo
```

### Build and run
```bash
docker compose build
docker compose up -d
docker compose ps
```

- Web: http://localhost:5173
- API: http://localhost:3000
- Migrations API container start hone par apne aap chalti hain.

### Logs and stop
```bash
docker compose logs -f api
docker compose down        # data safe rehta hai (named volume)
docker compose down -v     # DANGER: database data bhi delete
```

### Troubleshooting
- Container exit ho jaye: `docker compose logs api`
- Port 5432 busy ho: local Postgres band karo
- Login fail ho: Docker wale web (localhost:5173) se hi register/login karo
- Variable "not set" warning: `.env` file banayi ya nahi check karo

### Security decisions
- Multi-stage builds, API non-root user, web nginx-unprivileged
- `.dockerignore` mein `.env` aur `node_modules`, koi secret image mein nahi
- Secrets sirf runtime environment variables se aate hain

### CI notes (sirf documentation, workflow mein change nahi)
- API: context `apps/api`, Dockerfile `apps/api/Dockerfile`
- Web: context repo root, Dockerfile `apps/web/Dockerfile`, build arg `VITE_API_BASE_URL`
- Runtime secrets: `JWT_SECRET`, DB password

### Known gaps
- Image size optimize nahi hui (dev dependencies bhi copy hoti hain)
- Web ka API URL build-time pe bake hota hai
- Web container ka healthcheck nahi (static nginx)
- Production compose alag banana baaki hai