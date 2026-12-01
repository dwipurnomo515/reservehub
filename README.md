# ReserveHub

Multi-tenant SaaS booking & reservation platform.

## Tech Stack
- Backend: Laravel, PostgreSQL, Redis
- Frontend: React, TypeScript, Vite, Tailwind CSS

## Repository Structure
- `backend/` — Laravel REST API
- `frontend/` — React SPA
- `docker/` — Docker configuration
- `docs/` — Product & architecture documentation

## Getting Started
_Coming soon (Phase 2)._


## Local development

### Ports

| Service    | Host port |
|------------|-----------|
| API (Nginx)| 8001      |
| PostgreSQL | 5433      |
| Redis      | 6380      |
| Vite       | 5174      |

Ports can be changed in the root `.env`.

### First-time setup

```bash
cp .env.example .env                    # Docker Compose variables
cp backend/.env.example backend/.env    # Laravel variables
cp frontend/.env.example frontend/.env  # Vite variables (public!)
docker compose up -d
docker compose exec -u www-data app composer install
docker compose exec -u www-data app php artisan key:generate
docker compose exec -u www-data app php artisan migrate
curl -I http://localhost:8001/up        # expect HTTP 200
```

Run artisan/composer inside the container with `-u www-data`
to avoid root-owned files.