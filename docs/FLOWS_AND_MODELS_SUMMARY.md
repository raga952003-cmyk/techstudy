# User Flows & Data Models - Quick Summary

## Overview
This document provides a quick reference for user flows and data models in the TechStudy Tracker application.

---

## 🔄 Main User Flows

### 1. Authentication
```
Register → Login → Dashboard
```
- User creates account with email, password, name, skill level
- System generates JWT token
- User redirected to dashboard

### 2. Learning Path Creation
```
Dashboard → Enter Technology → Generate Path → View Path
```
- User enters technology (e.g., "Python")
- Backend scrapes content and uses LLM to generate curriculum
- Creates 30-day learning plan with daily tasks
- User can view and start learning

### 3. Daily Learning
```
Learning Path → Select Day → Study Resources → Complete Tasks → Mark Done
```
- User views daily tasks and resources
- Accesses documentation, videos, tutorials
- Takes quiz for assessment
- Does AI interview for practice
- Marks day as complete

### 4. Quiz Assessment
```
Start Quiz → Answer Questions → Submit → View Results → Review
```
- Multiple choice questions
- Instant feedback
- Score calculation
- Weak topic identification
- Option to retake

### 5. AI Interview Practice
```
Start Interview → Record Answer → Review → Next Question → Complete
```
- Video/audio recording
- Question-by-question format
- Answer tips provided
- Practice mode available
- Progress tracking

---

## 📊 Database Models

### User
```
id, email, hashed_password, full_name, skill_level, created_at
```
**Purpose**: Store user accounts and authentication

### LearningPath
```
id, user_id, technology, subtopics (JSON), daily_plan (JSON), created_at, is_active
```
**Purpose**: Store generated learning curricula

**Subtopics Structure**:
```json
[
  {
    "name": "Python Basics",
    "duration_days": 5
  }
]
```

**Daily Plan Structure**:
```json
[
  {
    "day": 1,
    "topic": "Python Basics",
    "tasks": ["Install Python", "Learn variables"],
    "resources": [
      {
        "type": "Documentation",
        "description": "Official Python Tutorial",
        "url": "https://..."
      }
    ]
  }
]
```

### Progress
```
id, user_id, learning_path_id, day_number, topic, completed, completion_date, notes
```
**Purpose**: Track user progress through learning paths

### Quiz
```
id, topic, questions (JSON), difficulty, created_at
```
**Purpose**: Store quiz questions and answers

**Questions Structure**:
```json
[
  {
    "id": 1,
    "question": "What is Python?",
    "options": ["A", "B", "C", "D"],
    "correct_answer": 1,
    "explanation": "Python is..."
  }
]
```

### QuizAttempt
```
id, user_id, quiz_id, answers (JSON), score, weak_areas (JSON), attempted_at
```
**Purpose**: Record quiz attempts and results

---

## 🔗 Relationships

```
User (1) ──────< (M) LearningPath
  │                      │
  │                      │
  └──< (M) Progress (M) ─┘
  │
  └──< (M) QuizAttempt (M) ──> Quiz
```

- One user has many learning paths
- One user has many progress records
- One learning path has many progress records
- One user has many quiz attempts
- One quiz has many attempts

---

## 📡 Key API Endpoints

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login

### Learning Paths
- `GET /api/learning-paths/` - List all paths
- `POST /api/learning-paths/` - Create new path
- `GET /api/learning-paths/:id` - Get path details
- `DELETE /api/learning-paths/:id` - Delete path

### Progress
- `GET /api/progress/:pathId` - Get progress
- `POST /api/progress/` - Update progress

### Quizzes
- `GET /api/quizzes/learning-path/:pathId/day/:day` - Get quiz
- `POST /api/quizzes/submit` - Submit answers

### Interviews
- `GET /api/interviews/:pathId/day/:day` - Get interview

---

## 🎯 User Journey Example

### Day 1: New User
```
1. Register account (Beginner level)
2. Create "Python" learning path
3. View 30-day plan generated
4. Start Day 1: "Python Basics"
5. Read documentation
6. Watch video tutorial
7. Take quiz (Score: 80%)
8. Record AI interview answer
9. Mark day complete
10. Progress: 3% (1/30 days)
```

### Week 1: Active Learner
```
1. Login to dashboard
2. Continue "Python" path (Day 5)
3. Complete daily tasks
4. Take quiz (Score: 90%)
5. Practice interview
6. Mark complete
7. Start "JavaScript" path
8. Progress: Python 17%, JavaScript 3%
```

---

## 💾 Data Flow Examples

### Creating a Learning Path
```
User Input: "Python"
  ↓
Backend scrapes web for Python content
  ↓
LLM generates curriculum:
  - Subtopics: Basics, Data Structures, OOP, etc.
  - Daily breakdown: 30 days
  - Tasks per day
  - Resources per day
  ↓
Save to database
  ↓
Return to frontend
  ↓
Display learning path
```

### Taking a Quiz
```
User clicks "Take Quiz"
  ↓
Fetch quiz from database
  ↓
Display questions one by one
  ↓
User selects answers
  ↓
Submit all answers
  ↓
Backend evaluates:
  - Compare with correct answers
  - Calculate score
  - Identify weak topics
  ↓
Save quiz attempt
  ↓
Return results
  ↓
Display score and feedback
```

### Recording Interview
```
User clicks "Start Recording"
  ↓
Request camera/microphone permission
  ↓
Permission granted?
  ├─ YES: Start video recording
  ├─ CAMERA ONLY: Audio recording
  └─ NO: Practice mode (no recording)
  ↓
User answers question
  ↓
Stop recording
  ↓
Save recording (local)
  ↓
Show playback
  ↓
Options: Re-record or Continue
```

---

## 🔐 Security & Validation

### User Data
- Email: Valid format, unique
- Password: Min 8 chars, hashed with bcrypt
- Skill level: Enum (beginner/intermediate/advanced)

### Authentication
- JWT tokens (24h expiration)
- Stored in localStorage
- Included in Authorization header
- Validated on each request

### Data Access
- Users can only access their own data
- User ID extracted from JWT token
- Authorization checks on all endpoints

---

## 📈 Progress Tracking

### Metrics Tracked
- Days completed per path
- Overall completion percentage
- Quiz scores
- Interview completions
- Weak topics identified

### Progress Calculation
```
Progress % = (Completed Days / Total Days) × 100
```

### Visual Indicators
- Progress bars
- Checkmarks on completed days
- Color coding (green = complete, blue = current, gray = upcoming)
- Statistics dashboard

---

## 🎨 Frontend State Management

### Auth Context
```javascript
{
  user: { id, email, full_name, skill_level },
  token: "jwt_token",
  isAuthenticated: true/false,
  login(), register(), logout()
}
```

### Learning Path State
```javascript
{
  path: { id, technology, subtopics, daily_plan },
  progress: [{ day_number, completed }],
  loading: true/false
}
```

### Quiz State
```javascript
{
  quiz: { quiz_id, topic, questions },
  answers: { questionId: answerIndex },
  currentQuestion: 0,
  result: { score, correct, total }
}
```

---

## 🚀 Quick Reference

### Page Routes
- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - Main dashboard
- `/learning-path/:id` - Learning path details
- `/quiz/:pathId/day/:day` - Quiz interface
- `/interview/:pathId/day/:day` - AI interview

### Component Library
- Button, Input, Card, Alert, Badge
- ProgressBar, Navbar, Container, LoadingSpinner

### External Services
- LLM API (Mistral/OpenAI) - Curriculum generation
- Web Scraping - Content curation
- WebRTC - Video/audio recording

---

## 📚 Documentation Links

For detailed information, see:
- **[USER_FLOWS.md](USER_FLOWS.md)** - Complete user flows
- **[DATA_MODELS.md](DATA_MODELS.md)** - Detailed data models
- **[ARCHITECTURE_OVERVIEW.md](ARCHITECTURE_OVERVIEW.md)** - System architecture
- **[API.md](API.md)** - API documentation

---

## 🎯 Key Takeaways

1. **User-Centric Design**: All flows designed around user learning journey
2. **Data-Driven**: Comprehensive tracking of progress and performance
3. **AI-Powered**: LLM generates personalized curricula
4. **Interactive**: Quizzes and interviews for active learning
5. **Scalable**: Well-structured models support growth
6. **Secure**: JWT authentication and data protection
7. **Modern**: React frontend, FastAPI backend
8. **Professional**: Production-ready architecture

---

This summary provides a quick overview of the main user flows and data models. For complete details, refer to the full documentation files.
