# Docker Development Environment Setup

## Overview
Professional Docker-based development environment with proper CORS configuration, proxy settings, and hot-reload support.

## Prerequisites
- Docker Desktop (Windows/Mac) or Docker Engine (Linux)
- Docker Compose v2.0+
- Git

## Quick Start

### 1. Clone and Setup
```bash
# Clone the repository
git clone <repository-url>
cd techstudy-tracker

# Copy environment file
cp .env.example .env

# Edit .env with your settings
# Update SECRET_KEY with: openssl rand -hex 32
```

### 2. Start Services
```bash
# Build and start all services
docker-compose up --build

# Or run in detached mode
docker-compose up -d

# View logs
docker-compose logs -f
```

### 3. Access Application
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

### 4. Stop Services
```bash
# Stop services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

## Architecture

### Services

#### Backend Service
- **Container**: techstudy-backend
- **Port**: 8000
- **Technology**: FastAPI + Uvicorn
- **Features**:
  - Hot reload enabled
  - CORS configured
  - Health check endpoint
  - SQLite database with volume persistence

#### Frontend Service
- **Container**: techstudy-frontend
- **Port**: 5173
- **Technology**: React + Vite
- **Features**:
  - Hot module replacement (HMR)
  - Proxy to backend API
  - Node modules cached in volume

### Network
- **Name**: techstudy-network
- **Type**: Bridge network
- **Purpose**: Inter-service communication

### Volumes
- **backend-data**: Persists database and uploaded files
- **node_modules**: Caches frontend dependencies

## Configuration

### Environment Variables

#### Backend (.env)
```bash
# Security
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Database
DATABASE_URL=sqlite:///./techstudy.db

# CORS
CORS_ORIGINS=http://localhost:5173,http://localhost:3000

# Optional
DEBUG=true
LOG_LEVEL=INFO
```

#### Frontend (.env)
```bash
VITE_API_URL=http://localhost:8000
```

### CORS Configuration
The backend is configured to accept requests from:
- http://localhost:5173 (Vite dev server)
- http://localhost:3000 (Alternative port)

To add more origins, update `CORS_ORIGINS` in `.env`:
```bash
CORS_ORIGINS=http://localhost:5173,http://localhost:3000,https://yourdomain.com
```

### Proxy Configuration
Vite automatically proxies API requests to the backend. Configuration in `vite.config.js`:
```javascript
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true
      }
    }
  }
})
```

## Development Workflow

### Making Changes

#### Backend Changes
1. Edit files in `backend/` directory
2. Uvicorn auto-reloads on file changes
3. Check logs: `docker-compose logs -f backend`

#### Frontend Changes
1. Edit files in `frontend/src/` directory
2. Vite HMR updates browser instantly
3. Check logs: `docker-compose logs -f frontend`

### Database Management

#### Initialize Database
```bash
# Run inside backend container
docker-compose exec backend python init_db.py
```

#### Access Database
```bash
# SQLite CLI
docker-compose exec backend sqlite3 techstudy.db

# Or copy database locally
docker cp techstudy-backend:/app/techstudy.db ./techstudy.db
```

#### Reset Database
```bash
# Stop services
docker-compose down

# Remove volume
docker volume rm techstudy_backend-data

# Restart and reinitialize
docker-compose up -d
docker-compose exec backend python init_db.py
```

### Installing Dependencies

#### Backend Dependencies
```bash
# Add to requirements.txt
echo "new-package==1.0.0" >> backend/requirements.txt

# Rebuild container
docker-compose up --build backend
```

#### Frontend Dependencies
```bash
# Run npm install in container
docker-compose exec frontend npm install package-name

# Or rebuild container
docker-compose up --build frontend
```

## Troubleshooting

### Port Already in Use
```bash
# Find process using port
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:8000 | xargs kill -9

# Or change port in docker-compose.yml
ports:
  - "8001:8000"  # Use 8001 instead
```

### CORS Errors
1. Check `CORS_ORIGINS` in `.env`
2. Verify frontend URL matches allowed origins
3. Restart backend: `docker-compose restart backend`
4. Clear browser cache

### Container Won't Start
```bash
# Check logs
docker-compose logs backend
docker-compose logs frontend

# Remove containers and rebuild
docker-compose down
docker-compose up --build
```

### Database Locked
```bash
# Stop all services
docker-compose down

# Remove database volume
docker volume rm techstudy_backend-data

# Restart
docker-compose up -d
```

### Hot Reload Not Working

#### Backend
```bash
# Ensure volume is mounted correctly
docker-compose down
docker-compose up -d

# Check if files are synced
docker-compose exec backend ls -la /app
```

#### Frontend
```bash
# Clear Vite cache
docker-compose exec frontend rm -rf node_modules/.vite

# Restart frontend
docker-compose restart frontend
```

## Production Deployment

### Build for Production
```bash
# Build frontend
cd frontend
npm run build

# Frontend build output in frontend/dist
```

### Production Docker Compose
Create `docker-compose.prod.yml`:
```yaml
version: '3.8'

services:
  backend:
    build:
      context: ./backend
    environment:
      - DEBUG=false
      - DATABASE_URL=postgresql://user:pass@db:5432/techstudy
    command: uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile.prod
    ports:
      - "80:80"

  db:
    image: postgres:15
    environment:
      - POSTGRES_DB=techstudy
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=password
    volumes:
      - postgres-data:/var/lib/postgresql/data

volumes:
  postgres-data:
```

### Security Considerations
1. Change `SECRET_KEY` to strong random value
2. Use PostgreSQL instead of SQLite
3. Enable HTTPS with reverse proxy (nginx)
4. Restrict CORS origins to production domains
5. Set `DEBUG=false`
6. Use environment-specific `.env` files
7. Implement rate limiting
8. Add authentication middleware

## Health Checks

### Backend Health
```bash
curl http://localhost:8000/health
```

### Frontend Health
```bash
curl http://localhost:5173
```

### Container Health
```bash
docker-compose ps
```

## Performance Optimization

### Backend
- Use production ASGI server (Gunicorn + Uvicorn workers)
- Enable response caching
- Optimize database queries
- Use connection pooling

### Frontend
- Enable production build optimizations
- Implement code splitting
- Use CDN for static assets
- Enable gzip compression

### Docker
- Use multi-stage builds
- Minimize layer count
- Use .dockerignore
- Cache dependencies

## Monitoring

### Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend

# Last 100 lines
docker-compose logs --tail=100 backend
```

### Resource Usage
```bash
# Container stats
docker stats

# Disk usage
docker system df
```

## Backup and Restore

### Backup Database
```bash
# Create backup
docker-compose exec backend sqlite3 techstudy.db ".backup /app/data/backup.db"

# Copy to host
docker cp techstudy-backend:/app/data/backup.db ./backup.db
```

### Restore Database
```bash
# Copy backup to container
docker cp ./backup.db techstudy-backend:/app/data/backup.db

# Restore
docker-compose exec backend sqlite3 techstudy.db ".restore /app/data/backup.db"
```

## Additional Resources
- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Vite Documentation](https://vitejs.dev/)
