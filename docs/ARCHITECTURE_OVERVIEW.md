# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend                             │
│                    (React + Vite)                            │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Login/  │  │Dashboard │  │ Learning │  │  Quiz/   │   │
│  │ Register │  │          │  │   Path   │  │Interview │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │         Component Library (9 components)            │    │
│  │  Button, Input, Card, Alert, Badge, Progress...    │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │              State Management                       │    │
│  │  AuthContext, useState, useEffect                   │    │
│  └────────────────────────────────────────────────────┘    │
└──────────────────────┬───────────────────────────────────────┘
                       │
                       │ HTTP/REST API
                       │ (Axios)
                       │
┌──────────────────────▼───────────────────────────────────────┐
│                         Backend                              │
│                    (FastAPI + Python)                        │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │                 API Routes                          │    │
│  │  /auth  /users  /learning-paths  /quizzes          │    │
│  │  /progress  /interviews                             │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │              Business Logic Services                │    │
│  │  • LLM Service (AI generation)                      │    │
│  │  • Scraper Service (content curation)               │    │
│  │  • Quiz Service (assessment)                        │    │
│  │  • Interview Service (practice)                     │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │              Authentication & Security              │    │
│  │  • JWT tokens                                       │    │
│  │  • Password hashing (bcrypt)                        │    │
│  │  • CORS middleware                                  │    │
│  └────────────────────────────────────────────────────┘    │
└──────────────────────┬───────────────────────────────────────┘
                       │
                       │ SQLAlchemy ORM
                       │
┌──────────────────────▼───────────────────────────────────────┐
│                       Database                               │
│                    (SQLite/PostgreSQL)                       │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Users   │  │ Learning │  │ Progress │  │  Quizzes │   │
│  │          │  │  Paths   │  │          │  │          │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│                                                              │
│  ┌──────────┐                                               │
│  │   Quiz   │                                               │
│  │ Attempts │                                               │
│  └──────────┘                                               │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│                    External Services                         │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                  │
│  │   LLM    │  │   Web    │  │  Video   │                  │
│  │   API    │  │ Scraping │  │Recording │                  │
│  │(Mistral) │  │          │  │  (WebRTC)│                  │
│  └──────────┘  └──────────┘  └──────────┘                  │
└──────────────────────────────────────────────────────────────┘
```

## Technology Stack

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite 5
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: CSS-in-JS with theme system
- **State**: Context API + Hooks

### Backend
- **Framework**: FastAPI
- **Language**: Python 3.9+
- **ORM**: SQLAlchemy
- **Database**: SQLite (dev) / PostgreSQL (prod)
- **Authentication**: JWT
- **Password**: bcrypt

### External Services
- **LLM**: Mistral AI / OpenAI GPT
- **Web Scraping**: BeautifulSoup4
- **Video**: WebRTC (browser native)

## Data Flow

### 1. User Registration
```
User → Frontend → POST /api/auth/register → Backend
                                              ↓
                                         Validate data
                                              ↓
                                         Hash password
                                              ↓
                                         Create user
                                              ↓
                                         Generate JWT
                                              ↓
Frontend ← Return token & user data ← Backend
```

### 2. Learning Path Creation
```
User → Frontend → POST /api/learning-paths/ → Backend
                                                 ↓
                                            Scrape web
                                                 ↓
                                            Call LLM API
                                                 ↓
                                            Generate curriculum
                                                 ↓
                                            Create resources
                                                 ↓
                                            Save to DB
                                                 ↓
Frontend ← Return learning path ← Backend
```

### 3. Quiz Flow
```
User → Frontend → GET /api/quizzes/:id → Backend → DB
                                                     ↓
Frontend ← Return quiz questions ← Backend ← Fetch quiz
     ↓
User answers
     ↓
Frontend → POST /api/quizzes/submit → Backend
                                        ↓
                                   Evaluate answers
                                        ↓
                                   Calculate score
                                        ↓
                                   Save attempt
                                        ↓
Frontend ← Return results ← Backend
```

## Security Architecture

### Authentication Flow
```
1. User Login
   ↓
2. Validate credentials
   ↓
3. Generate JWT token
   ↓
4. Return token to client
   ↓
5. Client stores in localStorage
   ↓
6. Include in Authorization header
   ↓
7. Backend validates token
   ↓
8. Extract user ID
   ↓
9. Authorize request
```

### Security Measures
- Password hashing (bcrypt, 12 rounds)
- JWT tokens (24h expiration)
- CORS configuration
- Input validation
- SQL injection prevention (ORM)
- XSS protection
- HTTPS (production)

## Component Architecture

### Frontend Components
```
App
├── AuthContext (Provider)
├── Router
│   ├── Login
│   ├── Register
│   ├── Dashboard
│   │   ├── Navbar
│   │   ├── Container
│   │   ├── Card (multiple)
│   │   ├── Input
│   │   ├── Button
│   │   ├── Badge
│   │   └── ProgressBar
│   ├── LearningPath
│   │   ├── Navbar
│   │   ├── Card (multiple)
│   │   ├── Button
│   │   └── ProgressBar
│   ├── Quiz
│   │   ├── Card
│   │   ├── Button
│   │   └── ProgressBar
│   └── AIInterview
│       ├── Card
│       ├── Button
│       └── Video Recording
└── PrivateRoute (HOC)
```

### Backend Structure
```
app/
├── api/
│   ├── auth.py (login, register)
│   ├── users.py (user management)
│   ├── learning_paths.py (CRUD)
│   ├── quizzes.py (quiz operations)
│   ├── progress.py (tracking)
│   └── interviews.py (AI interviews)
├── services/
│   ├── llm_service.py (AI generation)
│   ├── scraper_service.py (content)
│   ├── quiz_service.py (assessment)
│   └── interview_service.py (practice)
├── utils/
│   ├── auth.py (JWT handling)
│   └── security.py (password hashing)
├── models.py (database models)
├── schemas.py (Pydantic schemas)
├── database.py (DB connection)
├── config.py (settings)
└── main.py (FastAPI app)
```

## Deployment Architecture

### Development
```
Frontend: localhost:5173 (Vite dev server)
Backend: localhost:8080 (Uvicorn)
Database: SQLite (local file)
```

### Production
```
Frontend: Static hosting (Vercel/Netlify)
Backend: Cloud server (AWS/GCP/Azure)
Database: PostgreSQL (managed service)
CDN: CloudFlare
SSL: Let's Encrypt
```

## Scalability Considerations

### Current Architecture
- Monolithic backend
- Single database
- Synchronous processing

### Future Enhancements
- Microservices architecture
- Database replication
- Caching layer (Redis)
- Message queue (RabbitMQ)
- Load balancing
- CDN for static assets
- Horizontal scaling

## Performance Optimization

### Frontend
- Code splitting
- Lazy loading
- Image optimization
- Bundle size optimization
- Caching strategies

### Backend
- Database indexing
- Query optimization
- Connection pooling
- Response caching
- Async processing

## Monitoring & Logging

### Metrics to Track
- API response times
- Error rates
- User activity
- Database performance
- Resource usage

### Logging
- Application logs
- Error logs
- Access logs
- Audit logs

## Backup & Recovery

### Backup Strategy
- Daily database backups
- Code repository (Git)
- Configuration backups
- User data exports

### Recovery Plan
- Point-in-time recovery
- Disaster recovery
- Data restoration
- Service continuity

## API Documentation

### Endpoints Overview
```
Authentication:
  POST /api/auth/register
  POST /api/auth/login

Users:
  GET /api/users/me
  PUT /api/users/me

Learning Paths:
  GET /api/learning-paths/
  POST /api/learning-paths/
  GET /api/learning-paths/:id
  DELETE /api/learning-paths/:id

Progress:
  GET /api/progress/:pathId
  POST /api/progress/

Quizzes:
  GET /api/quizzes/learning-path/:pathId/day/:day
  POST /api/quizzes/submit

Interviews:
  GET /api/interviews/:pathId/day/:day
```

## Development Workflow

### Local Development
```
1. Clone repository
2. Install dependencies
   - Frontend: npm install
   - Backend: pip install -r requirements.txt
3. Setup environment variables
4. Initialize database
5. Start development servers
   - Frontend: npm run dev
   - Backend: uvicorn app.main:app --reload
6. Access application
   - Frontend: http://localhost:5173
   - Backend: http://localhost:8080
```

### Testing
```
Frontend:
  - Component tests (future)
  - Integration tests (future)
  - E2E tests (future)

Backend:
  - Unit tests (pytest)
  - API tests (future)
  - Integration tests (future)
```

### Deployment
```
1. Run tests
2. Build frontend (npm run build)
3. Deploy frontend to hosting
4. Deploy backend to server
5. Run database migrations
6. Verify deployment
7. Monitor for issues
```

## Conclusion

The TechStudy Tracker follows a modern, scalable architecture with clear separation of concerns, robust security, and room for future growth. The system is designed to be maintainable, testable, and performant.
