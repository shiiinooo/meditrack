# MediTrack

A hospital management system for tracking beds, rooms, departments, patients, admissions, and medical devices. Built with a Spring Boot REST API and a React frontend.

## Features

- **Dashboard** — live stats on bed occupancy and department capacity
- **Bed management** — track beds by type, status, and room assignment
- **Room & department management** — organise rooms by type and link them to departments
- **Admissions** — admit patients, record physical condition, and discharge them
- **Medical devices** — catalogue devices by category
- **User management** — admin-only user creation and role assignment
- **Global search** — search across patients, beds, rooms, and devices
- **Role-based access** — separate views and permissions for Admin and Staff roles
- **JWT authentication** — stateless, token-based login

## Tech Stack

| Layer | Technology |
|---|---|
| API | Spring Boot 4, Spring Security, JPA/Hibernate, Flyway |
| Database | PostgreSQL 16 |
| Frontend | React 18, TypeScript, Vite, TanStack Query, Tailwind CSS |
| UI components | Radix UI, shadcn/ui, Recharts |
| Containerisation | Docker, Docker Compose |

## Running with Docker (recommended)

```bash
cp .env.example .env   # fill in DB_PASSWORD and JWT_SECRET
docker-compose up --build
```

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| API | http://localhost:8088 |
| API docs (Swagger) | http://localhost:8088/swagger-ui.html |

## Running locally

### Prerequisites

- Java 21
- Node.js 18+
- PostgreSQL 16

### 1. Database

```sql
CREATE DATABASE meditrack_db;
CREATE USER meditrack_user WITH PASSWORD 'your-password';
GRANT ALL PRIVILEGES ON DATABASE meditrack_db TO meditrack_user;
```

### 2. API

```bash
cd api
cp .env.example .env   # edit DB_PASSWORD and JWT_SECRET
./mvnw spring-boot:run
```

API runs at `http://localhost:8088`. Flyway runs migrations automatically on startup.

### 3. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## Environment variables

### Docker Compose (root `.env`)

| Variable | Description |
|---|---|
| `DB_NAME` | PostgreSQL database name |
| `DB_USERNAME` | PostgreSQL user |
| `DB_PASSWORD` | PostgreSQL password |
| `JWT_SECRET` | Secret key for signing JWTs (min 32 chars) |
| `JWT_EXPIRATION_MS` | Token lifetime in milliseconds (default: 86400000) |
| `CORS_ALLOWED_ORIGINS` | Allowed frontend origin |
| `VITE_API_BASE_URL` | API base URL used by the frontend build |

### Local development

| Service | File | Required |
|---|---|---|
| API | `api/.env` | `DB_PASSWORD`, `JWT_SECRET` |
| Frontend | `frontend/.env` | `VITE_API_BASE_URL` |

Never commit `.env` files — use the `.env.example` templates.

## Project structure

```
meditrack/
├── api/                  # Spring Boot application
│   └── src/main/java/com/meditrack/api/
│       ├── admission/    # Patient admissions
│       ├── auth/         # JWT auth (login, filter, token util)
│       ├── bed/          # Bed management
│       ├── dashboard/    # Stats aggregation
│       ├── department/   # Departments
│       ├── device/       # Medical devices and categories
│       ├── room/         # Rooms
│       ├── search/       # Global search
│       └── user/         # Users and roles
├── frontend/             # React + TypeScript application
│   └── src/
│       ├── api/          # Axios API clients (one file per domain)
│       ├── components/   # Shared UI and layout components
│       ├── pages/        # Admin and Staff page views
│       └── hooks/        # Auth hook
└── docker-compose.yml
```

## Development seed accounts

These are created by the Flyway seed migration (`V2__seed_data.sql`) and exist only in local dev databases.

| Role | Email | Password |
|---|---|---|
| Admin | `admin@meditrack.com` | `admin123` |
| Staff | `dr.smith@meditrack.com` | `staff123` |
| Staff | `nurse.jones@meditrack.com` | `staff123` |

Do not use these credentials in any non-local environment.
