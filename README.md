# KineticFit

AI-powered athletic apparel platform that uses biomechanical sensor data to dynamically recommend, customize, and adapt performance gear to each athlete's unique body mechanics, training load, and recovery patterns.

## Features

- **Motion Mapping** — Capture and visualize biomechanical data from wearable sensors
- **Adaptive Training Engine** — AI-generated training plans that adapt to your performance
- **Recovery Pulse** — Track sleep, HRV, soreness, and mood with AI-powered recovery insights
- **Team Sync** — Create and join teams, share dashboards and recovery data
- **Performance Grid** — AI-driven gear recommendations with custom compression zones

## Tech Stack

- **Frontend:** React 18 + Vite + Tailwind CSS + Framer Motion + React Three Fiber
- **Backend:** Node.js + Express + Prisma ORM
- **Database:** PostgreSQL
- **AI:** Anthropic Claude (training plans, recovery insights, gear analysis)
- **Design:** Claymorphism — warm pastels, puffy 3D shapes, neumorphic shadows

## Quick Start

### 1. Clone and configure

    cp .env.example .env

Edit .env with your own secrets:
- POSTGRES_PASSWORD (set a strong password)
- JWT_SECRET (set a random string)
- ANTHROPIC_API_KEY (get one from console.anthropic.com)

### 2. Run with Docker Compose

    docker compose up --build

The app will be available at **http://localhost:3001**.

### 3. Development (without Docker)

Terminal 1 — Backend:

    cd backend
    cp .env.example .env
    npm install
    npx prisma migrate dev --name init
    npm run dev

Terminal 2 — Frontend:

    cd frontend
    npm install
    npm run dev

Frontend dev server runs at http://localhost:5173 with API proxy to :3001.

## API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | /api/auth/register | No | Register |
| POST | /api/auth/login | No | Login |
| GET | /api/auth/me | Yes | Get profile |
| PUT | /api/auth/me | Yes | Update profile |
| GET/POST/DELETE | /api/motion-sessions | Yes | Motion sessions CRUD |
| GET/POST/PUT/DELETE | /api/training-plans | Yes | Training plans CRUD |
| GET/POST/DELETE | /api/recovery-logs | Yes | Recovery logs CRUD |
| GET/POST/DELETE | /api/teams | Yes | Teams CRUD |
| POST | /api/teams/join | Yes | Join team by code |
| GET/POST | /api/gear-recommendations | Yes | Gear recommendations |
| POST | /api/ai/training-plan | Yes | AI training plan generation |
| POST | /api/ai/recovery-insight | Yes | AI recovery insights |
| POST | /api/ai/gear-analysis | Yes | AI gear analysis |
| GET | /api/health | No | Health check |

## License

MIT