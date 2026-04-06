# Data Models Documentation

## Overview
This document provides comprehensive documentation of all data models used in the TechStudy Tracker application, including database schemas, relationships, and data structures.

## Table of Contents
1. [Database Models](#database-models)
2. [API Data Structures](#api-data-structures)
3. [Frontend State Models](#frontend-state-models)
4. [Relationships](#relationships)
5. [Data Flow](#data-flow)

---

## 1. Database Models

### 1.1 User Model

**Table**: `users`

**Purpose**: Stores user account information and authentication data

**Schema**:
```python
class User(Base):
    __tablename__ = "users"
    
    id: Integer (Primary Key)
    email: String (Unique, Indexed, Required)
    hashed_password: String (Required)
    full_name: String
    skill_level: String  # 'beginner', 'intermediate', 'advanced'
    created_at: DateTime (Default: UTC now)
```

**Relationships**:
- One-to-Many with `LearningPath`
- One-to-Many with `Progress`
- One-to-Many with `QuizAttempt`

**Indexes**:
- Primary: `id`
- Unique: `email`

**Constraints**:
- Email must be unique
- Email must be valid format
- Password must be hashed (bcrypt)

**Example Data**:
```json
{
  "id": 1,
  "email": "john@example.com",
  "hashed_password": "$2b$12$...",
  "full_name": "John Doe",
  "skill_level": "intermediate",
  "created_at": "2026-04-01T10:00:00Z"
}
```

---

### 1.2 LearningPath Model

**Table**: `learning_paths`

**Purpose**: Stores generated learning paths with curriculum and daily plans

**Schema**:
```python
class LearningPath(Base):
    __tablename__ = "learning_paths"
    
    id: Integer (Primary Key)
    user_id: Integer (Foreign Key → users.id)
    technology: String (Required)
    subtopics: JSON  # Array of subtopic objects
    daily_plan: JSON  # Array of daily task objects
    created_at: DateTime (Default: UTC now)
    is_active: Boolean (Default: True)
```

**Relationships**:
- Many-to-One with `User`
- One-to-Many with `Progress`

**JSON Structures**:

**Subtopics Array**:
```json
[
  {
    "name": "Python Basics",
    "duration_days": 5,
    "description": "Introduction to Python syntax and fundamentals"
  },
  {
    "name": "Data Structures",
    "duration_days": 7,
    "description": "Lists, dictionaries, sets, and tuples"
  }
]
```

**Daily Plan Array**:
```json
[
  {
    "day": 1,
    "topic": "Python Basics",
    "day_in_topic": 1,
    "tasks": [
      "Install Python and set up development environment",
      "Learn about variables and data types",
      "Practice basic input/output operations"
    ],
    "resources": [
      {
        "type": "Documentation",
        "description": "Official Python Tutorial",
        "url": "https://docs.python.org/3/tutorial/"
      },
      {
        "type": "Video Tutorial",
        "description": "Python for Beginners",
        "url": "https://youtube.com/..."
      },
      {
        "type": "Quiz",
        "description": "Test your Python basics knowledge"
      },
      {
        "type": "Reference Documents",
        "description": "Additional learning materials",
        "urls": [
          {
            "name": "Python Cheat Sheet",
            "url": "https://..."
          },
          {
            "name": "Best Practices Guide",
            "url": "https://..."
          }
        ]
      }
    ]
  }
]
```

**Example Complete Record**:
```json
{
  "id": 1,
  "user_id": 1,
  "technology": "Python",
  "subtopics": [...],
  "daily_plan": [...],
  "created_at": "2026-04-01T10:30:00Z",
  "is_active": true
}
```

---

### 1.3 Progress Model

**Table**: `progress`

**Purpose**: Tracks user progress through learning paths

**Schema**:
```python
class Progress(Base):
    __tablename__ = "progress"
    
    id: Integer (Primary Key)
    user_id: Integer (Foreign Key → users.id)
    learning_path_id: Integer (Foreign Key → learning_paths.id)
    day_number: Integer
    topic: String
    completed: Boolean (Default: False)
    completion_date: DateTime (Nullable)
    notes: Text (Nullable)
```

**Relationships**:
- Many-to-One with `User`
- Many-to-One with `LearningPath`

**Indexes**:
- Composite: `(user_id, learning_path_id, day_number)`

**Example Data**:
```json
{
  "id": 1,
  "user_id": 1,
  "learning_path_id": 1,
  "day_number": 1,
  "topic": "Python Basics",
  "completed": true,
  "completion_date": "2026-04-01T15:30:00Z",
  "notes": "Completed all exercises, need to review list comprehensions"
}
```

---

### 1.4 Quiz Model

**Table**: `quizzes`

**Purpose**: Stores quiz questions and answers for assessments

**Schema**:
```python
class Quiz(Base):
    __tablename__ = "quizzes"
    
    id: Integer (Primary Key)
    topic: String (Required)
    questions: JSON  # Array of question objects
    difficulty: String  # 'easy', 'medium', 'hard'
    created_at: DateTime (Default: UTC now)
```

**Questions JSON Structure**:
```json
{
  "quiz_id": 1,
  "topic": "Python Basics",
  "difficulty": "medium",
  "total_questions": 5,
  "questions": [
    {
      "id": 1,
      "question": "What is the output of print(type([]))?",
      "options": [
        "<class 'list'>",
        "<class 'dict'>",
        "<class 'tuple'>",
        "<class 'set'>"
      ],
      "correct_answer": 0,
      "explanation": "The [] syntax creates an empty list in Python, so type([]) returns <class 'list'>"
    },
    {
      "id": 2,
      "question": "Which keyword is used to define a function in Python?",
      "options": [
        "function",
        "def",
        "func",
        "define"
      ],
      "correct_answer": 1,
      "explanation": "The 'def' keyword is used to define functions in Python"
    }
  ]
}
```

**Example Record**:
```json
{
  "id": 1,
  "topic": "Python Basics - Day 1",
  "questions": [...],
  "difficulty": "medium",
  "created_at": "2026-04-01T10:00:00Z"
}
```

---

### 1.5 QuizAttempt Model

**Table**: `quiz_attempts`

**Purpose**: Records user quiz attempts and results

**Schema**:
```python
class QuizAttempt(Base):
    __tablename__ = "quiz_attempts"
    
    id: Integer (Primary Key)
    user_id: Integer (Foreign Key → users.id)
    quiz_id: Integer (Foreign Key → quizzes.id)
    answers: JSON  # User's answers
    score: Float  # Percentage score
    weak_areas: JSON  # Array of topics needing review
    attempted_at: DateTime (Default: UTC now)
```

**Relationships**:
- Many-to-One with `User`
- Many-to-One with `Quiz`

**Answers JSON Structure**:
```json
{
  "1": 0,  // Question ID: Selected option index
  "2": 1,
  "3": 2,
  "4": 0,
  "5": 3
}
```

**Weak Areas JSON Structure**:
```json
[
  "List comprehensions",
  "Dictionary methods",
  "Exception handling"
]
```

**Example Record**:
```json
{
  "id": 1,
  "user_id": 1,
  "quiz_id": 1,
  "answers": {"1": 0, "2": 1, "3": 2},
  "score": 80.0,
  "weak_areas": ["List comprehensions"],
  "attempted_at": "2026-04-01T16:00:00Z"
}
```

---

## 2. API Data Structures

### 2.1 Authentication

**Register Request**:
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "full_name": "John Doe",
  "skill_level": "intermediate"
}
```

**Login Request**:
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

**Auth Response**:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "full_name": "John Doe",
    "skill_level": "intermediate"
  }
}
```

---

### 2.2 Learning Path

**Create Path Request**:
```json
{
  "technology": "Python",
  "skill_level": "beginner"
}
```

**Learning Path Response**:
```json
{
  "id": 1,
  "technology": "Python",
  "subtopics": [
    {
      "name": "Python Basics",
      "duration_days": 5
    }
  ],
  "daily_plan": [
    {
      "day": 1,
      "topic": "Python Basics",
      "tasks": [...],
      "resources": [...]
    }
  ],
  "created_at": "2026-04-01T10:30:00Z"
}
```

---

### 2.3 Quiz

**Quiz Response**:
```json
{
  "quiz_id": 1,
  "topic": "Python Basics",
  "difficulty": "medium",
  "total_questions": 5,
  "questions": [
    {
      "id": 1,
      "question": "What is Python?",
      "options": ["A snake", "A programming language", "A framework", "A database"],
      "correct_answer": 1,
      "explanation": "Python is a high-level programming language"
    }
  ]
}
```

**Submit Quiz Request**:
```json
{
  "quiz_id": 1,
  "answers": {
    "1": 1,
    "2": 0,
    "3": 2
  }
}
```

**Quiz Result Response**:
```json
{
  "score": 80.0,
  "correct": 4,
  "total": 5,
  "passed": true,
  "feedback": "Great job! You passed the quiz.",
  "results": [
    {
      "question": "What is Python?",
      "user_answer": 1,
      "correct_answer": 1,
      "is_correct": true,
      "explanation": "Python is a high-level programming language"
    }
  ],
  "weak_topics": ["List comprehensions"]
}
```

---

### 2.4 AI Interview

**Interview Response**:
```json
{
  "day": 1,
  "topic": "Python Basics",
  "difficulty": "medium",
  "duration_minutes": 15,
  "instructions": [
    "Answer each question clearly and concisely",
    "Take 2-3 minutes per question",
    "You can re-record your answers"
  ],
  "preparation_tips": [
    "Review the day's learning materials",
    "Practice explaining concepts out loud",
    "Think of real-world examples"
  ],
  "questions": [
    {
      "question": "Explain what Python is and why it's popular",
      "type": "Technical",
      "difficulty": "Easy",
      "tips": [
        "Mention key features like readability",
        "Discuss use cases",
        "Compare with other languages"
      ]
    },
    {
      "question": "Describe a project where you would use Python",
      "type": "Behavioral",
      "difficulty": "Medium",
      "tips": [
        "Be specific about the project",
        "Explain your role",
        "Discuss challenges and solutions"
      ]
    }
  ]
}
```

---

### 2.5 Progress

**Progress Update Request**:
```json
{
  "day_number": 1,
  "topic": "Python Basics",
  "completed": true
}
```

**Progress Response**:
```json
[
  {
    "id": 1,
    "day_number": 1,
    "topic": "Python Basics",
    "completed": true,
    "completion_date": "2026-04-01T15:30:00Z"
  },
  {
    "id": 2,
    "day_number": 2,
    "topic": "Python Basics",
    "completed": false,
    "completion_date": null
  }
]
```

---

## 3. Frontend State Models

### 3.1 Auth Context

```javascript
{
  user: {
    id: number,
    email: string,
    full_name: string,
    skill_level: string
  },
  token: string,
  isAuthenticated: boolean,
  login: (email, password) => Promise,
  register: (email, password, full_name, skill_level) => Promise,
  logout: () => void
}
```

### 3.2 Learning Path State

```javascript
{
  path: {
    id: number,
    technology: string,
    subtopics: Array<{
      name: string,
      duration_days: number
    }>,
    daily_plan: Array<{
      day: number,
      topic: string,
      tasks: string[],
      resources: Array<Resource>
    }>
  },
  progress: Array<{
    day_number: number,
    completed: boolean
  }>,
  loading: boolean,
  error: string
}
```

### 3.3 Quiz State

```javascript
{
  quiz: {
    quiz_id: number,
    topic: string,
    questions: Array<Question>
  },
  answers: {
    [questionId]: answerIndex
  },
  currentQuestion: number,
  result: {
    score: number,
    correct: number,
    total: number,
    results: Array<QuestionResult>
  },
  loading: boolean
}
```

### 3.4 Interview State

```javascript
{
  interview: {
    day: number,
    topic: string,
    questions: Array<InterviewQuestion>
  },
  currentQuestion: number,
  isRecording: boolean,
  recordingTime: number,
  videoURL: string,
  showTips: boolean,
  loading: boolean
}
```

---

## 4. Relationships

### 4.1 Entity Relationship Diagram

```
User (1) ──────< (M) LearningPath
  │                      │
  │                      │
  │                      │
  └──< (M) Progress (M) ─┘
  │
  │
  └──< (M) QuizAttempt (M) ──> Quiz
```

### 4.2 Relationship Details

**User → LearningPath** (One-to-Many)
- One user can have multiple learning paths
- Each path belongs to one user
- Cascade delete: Delete user → Delete all their paths

**User → Progress** (One-to-Many)
- One user can have multiple progress records
- Each progress record belongs to one user
- Tracks completion across all paths

**LearningPath → Progress** (One-to-Many)
- One path can have multiple progress records
- Each progress record belongs to one path
- Tracks daily completion within a path

**User → QuizAttempt** (One-to-Many)
- One user can have multiple quiz attempts
- Each attempt belongs to one user
- Tracks quiz history

**Quiz → QuizAttempt** (One-to-Many)
- One quiz can have multiple attempts
- Each attempt references one quiz
- Allows retaking quizzes

---

## 5. Data Flow

### 5.1 Learning Path Creation Flow

```
User Input (Technology)
  ↓
POST /api/learning-paths/
  ↓
Backend Processing:
  1. Web Scraping Service
     → Fetch current content
  2. LLM Service
     → Generate curriculum
     → Create subtopics
     → Plan daily tasks
  3. Resource Curation
     → Find documentation
     → Find videos
     → Create quizzes
  ↓
Create LearningPath Record
  ↓
Return to Frontend
  ↓
Display in UI
```

### 5.2 Progress Tracking Flow

```
User Marks Day Complete
  ↓
POST /api/progress/
  ↓
Create/Update Progress Record:
  - day_number
  - completed = true
  - completion_date = now
  ↓
Calculate Progress Percentage:
  completed_days / total_days * 100
  ↓
Return Updated Progress
  ↓
Update UI:
  - Progress bar
  - Day checkmark
  - Statistics
```

### 5.3 Quiz Submission Flow

```
User Submits Answers
  ↓
POST /api/quizzes/submit
  ↓
Backend Evaluation:
  1. Compare answers with correct_answer
  2. Calculate score
  3. Identify weak topics
  4. Generate feedback
  ↓
Create QuizAttempt Record
  ↓
Return Results
  ↓
Display in UI:
  - Score
  - Breakdown
  - Explanations
  - Recommendations
```

---

## 6. Data Validation

### 6.1 User Data

**Email**:
- Format: Valid email format
- Unique: Must not exist in database
- Required: Cannot be null

**Password**:
- Minimum length: 8 characters
- Must contain: Letters and numbers
- Hashed: Never stored in plain text

**Skill Level**:
- Enum: 'beginner', 'intermediate', 'advanced'
- Default: 'beginner'

### 6.2 Learning Path Data

**Technology**:
- Required: Cannot be empty
- Type: String
- Max length: 100 characters

**Subtopics**:
- Type: JSON array
- Minimum: 1 subtopic
- Each subtopic must have: name, duration_days

**Daily Plan**:
- Type: JSON array
- Minimum: 1 day
- Each day must have: day, topic, tasks, resources

### 6.3 Progress Data

**Day Number**:
- Type: Integer
- Minimum: 1
- Must exist in learning path

**Completed**:
- Type: Boolean
- Default: False

### 6.4 Quiz Data

**Answers**:
- Type: Object
- Keys: Question IDs
- Values: Option indexes (0-3)
- Must answer all questions

---

## 7. Data Security

### 7.1 Sensitive Data

**Passwords**:
- Hashed using bcrypt
- Salt rounds: 12
- Never returned in API responses

**JWT Tokens**:
- Signed with secret key
- Expiration: 24 hours
- Stored in localStorage (frontend)

### 7.2 Data Access

**Authorization**:
- Users can only access their own data
- JWT token required for protected routes
- User ID extracted from token

**Validation**:
- Input sanitization
- SQL injection prevention (SQLAlchemy ORM)
- XSS protection

---

## 8. Data Optimization

### 8.1 Indexes

**Users Table**:
- Primary key: `id`
- Unique index: `email`

**Learning Paths Table**:
- Primary key: `id`
- Foreign key index: `user_id`

**Progress Table**:
- Primary key: `id`
- Composite index: `(user_id, learning_path_id, day_number)`

### 8.2 Caching Strategy

**Future Enhancements**:
- Cache learning paths (Redis)
- Cache quiz questions
- Cache user progress
- Invalidate on updates

---

## 9. Data Migration

### 9.1 Schema Changes

**Version Control**:
- Alembic for migrations
- Track schema versions
- Rollback capability

**Migration Process**:
1. Create migration script
2. Test on development
3. Backup production data
4. Apply migration
5. Verify data integrity

---

## 10. Data Backup

### 10.1 Backup Strategy

**Frequency**:
- Daily automated backups
- Pre-deployment backups
- On-demand backups

**Retention**:
- Daily: 7 days
- Weekly: 4 weeks
- Monthly: 12 months

**Recovery**:
- Point-in-time recovery
- Disaster recovery plan
- Regular restore testing

---

## Conclusion

The TechStudy Tracker uses a well-structured data model that supports the complete learning journey from registration to mastery. The models are designed for scalability, maintainability, and data integrity.
