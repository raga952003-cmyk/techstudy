# TechStudy Tracker - Quick Start Guide

## 🚀 Application is Running!

### Backend API
- URL: http://127.0.0.1:8080
- API Docs: http://127.0.0.1:8080/docs (Swagger UI)
- Health Check: http://127.0.0.1:8080/health

### Frontend Application
- URL: http://localhost:5175
- Open this in your browser to start using the app!

## ✅ System Status
- Backend: Running on port 8080
- Frontend: Running on port 5175
- Database: SQLite (backend/techstudy.db)
- Authentication: Working with SHA256 password hashing

## 📝 How to Use

### 1. Register an Account
- Go to http://localhost:5175
- Click "Register"
- Fill in your details:
  - Full Name
  - Email
  - Password
  - Skill Level (Beginner/Intermediate/Advanced)

### 2. Create a Learning Path
- After login, you'll see the Dashboard
- Enter a technology you want to learn (e.g., "Python", "DevOps", "React")
- Click "Generate Learning Path"
- The system will create a personalized study plan

### 3. Follow Your Study Plan
- Click on your learning path to see the daily breakdown
- Each day has specific tasks and topics
- Mark days as complete as you progress

### 4. Take Quizzes (Coming Soon)
- Quiz generation is implemented but needs LLM integration
- You can test the API at http://127.0.0.1:8080/docs

## 🛠️ Development

### Stop the Servers
To stop the running servers, use Ctrl+C in their respective terminals.

### Restart Backend
```bash
cd backend
.\venv\Scripts\Activate.ps1
uvicorn app.main:app --reload --host 127.0.0.1 --port 8080
```

### Restart Frontend
```bash
cd frontend
npm run dev
```

## 📊 Database
- Using SQLite (file: backend/techstudy.db)
- All data is stored locally
- To reset: delete techstudy.db and run `python init_db.py`

## 🔑 Test the API
Visit http://127.0.0.1:8080/docs for interactive API documentation where you can:
- Test all endpoints
- See request/response schemas
- Try authentication flows

## 🎯 Next Steps
1. Integrate real LLM (Mistral/OpenAI) for better content generation
2. Add FAISS vector database for content retrieval
3. Implement quiz generation with AI
4. Add OAuth login (Google, LinkedIn)
5. Build adaptive learning features

Enjoy learning with TechStudy Tracker! 🎓
