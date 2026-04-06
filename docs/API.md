# API Documentation

## Authentication

### Register
```
POST /api/auth/register
Body: {
  "email": "user@example.com",
  "password": "password123",
  "full_name": "John Doe",
  "skill_level": "beginner"
}
```

### Login
```
POST /api/auth/login
Body: {
  "email": "user@example.com",
  "password": "password123"
}
Response: {
  "access_token": "jwt_token",
  "token_type": "bearer"
}
```

## Learning Paths

### Create Learning Path
```
POST /api/learning-paths/
Headers: Authorization: Bearer {token}
Body: {
  "technology": "Python",
  "skill_level": "beginner"
}
```

### Get All Learning Paths
```
GET /api/learning-paths/
Headers: Authorization: Bearer {token}
```

### Get Specific Learning Path
```
GET /api/learning-paths/{path_id}
Headers: Authorization: Bearer {token}
```

## Progress Tracking

### Update Progress
```
POST /api/progress/?learning_path_id={path_id}
Headers: Authorization: Bearer {token}
Body: {
  "day_number": 1,
  "topic": "Python Basics",
  "completed": true,
  "notes": "Completed all exercises"
}
```

### Get Progress
```
GET /api/progress/{learning_path_id}
Headers: Authorization: Bearer {token}
```

## Quizzes

### Generate Quiz
```
POST /api/quizzes/generate
Body: {
  "topic": "Python Basics",
  "difficulty": "medium"
}
```

### Get Quiz
```
GET /api/quizzes/{quiz_id}
```

### Submit Quiz
```
POST /api/quizzes/submit
Headers: Authorization: Bearer {token}
Body: {
  "quiz_id": 1,
  "answers": {
    "1": "Option A",
    "2": "Concept 1"
  }
}
```
