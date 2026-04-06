# 🐳 Docker Quick Start Guide

Get TechStudy Tracker running in 5 minutes with Docker!

## Prerequisites
- Docker Desktop (Windows/Mac) or Docker Engine (Linux)
- Docker Compose v2.0+
- 4GB RAM minimum
- 10GB disk space

## Quick Start

### 1. Clone & Setup (1 minute)
```bash
# Clone repository
git clone <repository-url>
cd techstudy-tracker

# Copy environment files
cp .env.example .env
cp frontend/.env.example frontend/.env
cp backend/.env.example backend/.env

# Generate secret key (optional but recommended)
# Linux/Mac:
openssl rand -hex 32

# Windows PowerShell:
# [Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))

# Update SECRET_KEY in .env with generated value
```

### 2. Start Services (2 minutes)
```bash
# Build and start all services
docker-compose up --build

# Or run in background (detached mode)
docker-compose up -d --build
```

### 3. Initialize Database (30 seconds)
```bash
# Wait for services to start, then initialize database
docker-compose exec backend python init_db.py
```

### 4. Access Application (30 seconds)
Open your browser:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/api/docs
- **Component Showcase**: http://localhost:5173/showcase

## That's It! 🎉

Your application is now running with:
- ✅ Hot reload enabled (changes auto-update)
- ✅ CORS configured
- ✅ Database initialized
- ✅ Health checks active
- ✅ Professional UI theme

## Common Commands

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend

# Last 50 lines
docker-compose logs --tail=50 backend
```

### Stop Services
```bash
# Stop services (keeps data)
docker-compose down

# Stop and remove volumes (fresh start)
docker-compose down -v
```

### Restart Services
```bash
# Restart all
docker-compose restart

# Restart specific service
docker-compose restart backend
```

### Check Status
```bash
# View running containers
docker-compose ps

# View resource usage
docker stats
```

## Troubleshooting

### Port Already in Use
```bash
# Windows - Find and kill process
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Linux/Mac - Find and kill process
lsof -ti:8000 | xargs kill -9

# Or change port in docker-compose.yml
```

### Services Won't Start
```bash
# Check logs for errors
docker-compose logs

# Remove everything and start fresh
docker-compose down -v
docker system prune -a
docker-compose up --build
```

### Database Issues
```bash
# Reset database
docker-compose down -v
docker-compose up -d
docker-compose exec backend python init_db.py
```

### CORS Errors
```bash
# Check .env file has correct CORS_ORIGINS
# Restart backend
docker-compose restart backend

# Clear browser cache
```

## Development Workflow

### Making Code Changes
1. Edit files in `frontend/src/` or `backend/app/`
2. Changes automatically reload
3. Refresh browser to see updates

### Installing Dependencies

#### Backend (Python)
```bash
# Add to requirements.txt
echo "package-name==1.0.0" >> backend/requirements.txt

# Rebuild container
docker-compose up --build backend
```

#### Frontend (Node)
```bash
# Install in container
docker-compose exec frontend npm install package-name

# Or rebuild
docker-compose up --build frontend
```

### Database Operations
```bash
# Access SQLite database
docker-compose exec backend sqlite3 techstudy.db

# Backup database
docker-compose exec backend sqlite3 techstudy.db ".backup /app/data/backup.db"
docker cp techstudy-backend:/app/data/backup.db ./backup.db

# Restore database
docker cp ./backup.db techstudy-backend:/app/data/backup.db
docker-compose exec backend sqlite3 techstudy.db ".restore /app/data/backup.db"
```

## Next Steps

### Explore the Application
1. Register a new account at http://localhost:5173/register
2. View component showcase at http://localhost:5173/showcase
3. Check API documentation at http://localhost:8000/api/docs

### Read Documentation
- [Component Library](docs/COMPONENT_LIBRARY.md) - UI components guide
- [Docker Setup](docs/DOCKER_SETUP.md) - Detailed Docker guide
- [Modernization Guide](docs/MODERNIZATION_GUIDE.md) - Complete overview
- [API Documentation](docs/API.md) - API reference

### Customize
1. Update colors in `frontend/src/styles/theme.js`
2. Modify components in `frontend/src/components/`
3. Add API endpoints in `backend/app/api/`
4. Update environment variables in `.env`

## Production Deployment

### Build for Production
```bash
# Frontend
cd frontend
npm run build

# Backend - use production server
# Update docker-compose.yml to use gunicorn
```

### Security Checklist
- [ ] Change SECRET_KEY to strong random value
- [ ] Use PostgreSQL instead of SQLite
- [ ] Enable HTTPS
- [ ] Restrict CORS_ORIGINS to production domain
- [ ] Set DEBUG=false
- [ ] Implement rate limiting
- [ ] Add authentication middleware
- [ ] Enable security headers

## Support

### Getting Help
1. Check [docs/](docs/) folder
2. Review [MODERNIZATION_COMPLETE.md](MODERNIZATION_COMPLETE.md)
3. Check troubleshooting section above
4. Create GitHub issue with details

### Useful Links
- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)

---

**Happy Coding! 🚀**
