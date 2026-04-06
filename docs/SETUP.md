# TechStudy Tracker - Setup Guide

## Prerequisites

- Python 3.9+
- Node.js 18+
- PostgreSQL 14+

## Database Setup

1. Install PostgreSQL
2. Create database:
```sql
CREATE DATABASE techstudy;
CREATE USER techstudy_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE techstudy TO techstudy_user;
```

## Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file:
```bash
cp .env.example .env
```

5. Update `.env` with your configuration:
```
DATABASE_URL=postgresql://techstudy_user:your_password@localhost:5432/techstudy
SECRET_KEY=generate-a-secure-random-key
```

6. Run database migrations:
```bash
alembic upgrade head
```

7. Start the server:
```bash
uvicorn app.main:app --reload
```

API will be available at: http://localhost:8000

## Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Frontend will be available at: http://localhost:5173

## Testing the Application

1. Open http://localhost:5173
2. Register a new account
3. Create a learning path for a technology (e.g., "Python")
4. View your personalized study plan
5. Mark days as complete to track progress

## Next Steps

- Configure LLM API keys for better content generation
- Set up OAuth providers (Google, LinkedIn)
- Implement FAISS vector database for content retrieval
- Add quiz generation with real LLM integration
