# User Flows Documentation

## Overview
This document outlines all user flows in the TechStudy Tracker application, from registration to completing learning paths.

## Table of Contents
1. [Authentication Flows](#authentication-flows)
2. [Learning Path Creation](#learning-path-creation)
3. [Daily Learning Flow](#daily-learning-flow)
4. [Quiz Flow](#quiz-flow)
5. [AI Interview Flow](#ai-interview-flow)
6. [Progress Tracking](#progress-tracking)

---

## 1. Authentication Flows

### 1.1 User Registration Flow

```
START → Register Page
  ↓
User enters:
  - Full Name
  - Email
  - Password
  - Skill Level (Beginner/Intermediate/Advanced)
  ↓
Submit Registration
  ↓
Backend validates:
  - Email format
  - Password strength
  - Unique email
  ↓
Create user account
  ↓
Generate JWT token
  ↓
Redirect to Dashboard
END
```

**Pages Involved:**
- `/register` - Registration form

**API Endpoints:**
- `POST /api/auth/register`

**Data Created:**
- User record in database
- JWT authentication token

### 1.2 User Login Flow

```
START → Login Page
  ↓
User enters:
  - Email
  - Password
  ↓
Submit Login
  ↓
Backend validates credentials
  ↓
Generate JWT token
  ↓
Store token in localStorage
  ↓
Redirect to Dashboard
END
```

**Pages Involved:**
- `/login` - Login form

**API Endpoints:**
- `POST /api/auth/login`

**Data Retrieved:**
- User profile
- JWT token

---

## 2. Learning Path Creation

### 2.1 Create New Learning Path Flow

```
START → Dashboard
  ↓
User enters technology name
(e.g., "Python", "React", "DevOps")
  ↓
Click "Generate Path"
  ↓
Show loading state
  ↓
Backend processes:
  1. Scrape relevant content
  2. Generate subtopics using LLM
  3. Create daily study plan
  4. Generate resources
  ↓
Create LearningPath record
  ↓
Redirect to Learning Path page
END
```

**Pages Involved:**
- `/dashboard` - Path creation form
- `/learning-path/:id` - Generated path view

**API Endpoints:**
- `POST /api/learning-paths/`
  - Input: `{ technology, skill_level }`
  - Output: Complete learning path with daily plan

**Data Created:**
- LearningPath record with:
  - Technology name
  - Subtopics array
  - Daily plan (tasks, resources)
  - User association

**Processing Steps:**
1. Web scraping for current content
2. LLM generates curriculum structure
3. Resource curation
4. Daily task breakdown

---

## 3. Daily Learning Flow

### 3.1 View Learning Path

```
START → Dashboard
  ↓
Click on Learning Path card
  ↓
Navigate to /learning-path/:id
  ↓
Display:
  - Path overview
  - Progress bar
  - Topics overview
  - Daily study plan
  ↓
User can:
  - View day details
  - Access resources
  - Mark days complete
  - Take quizzes
  - Do AI interviews
END
```

**Page Components:**
- Path header with technology badge
- Overall progress visualization
- Topics grid
- Daily plan cards

### 3.2 Complete a Day

```
START → Learning Path Page
  ↓
Select a day
  ↓
View day details:
  - Topic name
  - Tasks list
  - Learning resources
  - Quiz link
  - Interview link
  ↓
Study materials
  ↓
Click "Mark Complete"
  ↓
Update progress in database
  ↓
Progress bar updates
  ↓
Day marked with checkmark
END
```

**API Endpoints:**
- `GET /api/learning-paths/:id` - Get path details
- `GET /api/progress/:pathId` - Get user progress
- `POST /api/progress/` - Mark day complete
  - Input: `{ day_number, topic, completed }`

**Data Updated:**
- Progress record
- Completion date
- Progress percentage

### 3.3 Access Learning Resources

```
START → Day card
  ↓
View resources section
  ↓
Resources types:
  - Documentation links
  - Video tutorials
  - Reference documents
  - Practice exercises
  - Quiz assessments
  ↓
Click resource
  ↓
Options:
  - External link → Opens in new tab
  - Quiz → Navigate to /quiz/:pathId/day/:day
  - Interview → Navigate to /interview/:pathId/day/:day
  - Multiple URLs → Show all options
END
```

**Resource Types:**
1. **Documentation** - Official docs, guides
2. **Video Tutorials** - YouTube, course videos
3. **Reference Documents** - Multiple curated links
4. **Quizzes** - Internal assessment
5. **Interviews** - AI-powered practice

---

## 4. Quiz Flow

### 4.1 Take Quiz

```
START → Learning Path
  ↓
Click "Quiz" resource or button
  ↓
Navigate to /quiz/:pathId/day/:day
  ↓
Load quiz from backend
  ↓
Display:
  - Quiz header (topic, difficulty)
  - Progress bar
  - Current question
  - Multiple choice options
  ↓
User selects answer
  ↓
Click "Next" or "Submit"
  ↓
Repeat for all questions
  ↓
Submit quiz
  ↓
Backend evaluates answers
  ↓
Display results:
  - Score percentage
  - Correct/incorrect breakdown
  - Explanations
  - Weak topics
  ↓
Options:
  - Retake quiz
  - Continue learning
END
```

**Pages Involved:**
- `/quiz/:pathId/day/:day` - Quiz interface

**API Endpoints:**
- `GET /api/quizzes/learning-path/:pathId/day/:day` - Get quiz
- `POST /api/quizzes/submit` - Submit answers
  - Input: `{ quiz_id, answers }`
  - Output: `{ score, correct, total, results, weak_topics }`

**Quiz Structure:**
```javascript
{
  quiz_id: number,
  topic: string,
  difficulty: string,
  total_questions: number,
  questions: [
    {
      id: number,
      question: string,
      options: string[],
      correct_answer: number,
      explanation: string
    }
  ]
}
```

### 4.2 Quiz Results Flow

```
Results Display:
  ↓
Show score with visual feedback:
  - 🎉 if passed (≥70%)
  - 📚 if needs review (<70%)
  ↓
Detailed breakdown:
  - ✅ Correct answers with explanations
  - ❌ Incorrect answers with:
    * User's answer
    * Correct answer
    * Explanation
  ↓
Weak topics identified
  ↓
Recommendations:
  - Review specific topics
  - Retake quiz
  - Continue to next day
END
```

**Data Stored:**
- QuizAttempt record
- Score
- Weak areas
- Timestamp

---

## 5. AI Interview Flow

### 5.1 Start AI Interview

```
START → Learning Path
  ↓
Click "Take AI Video Interview"
  ↓
Navigate to /interview/:pathId/day/:day
  ↓
Load interview from backend
  ↓
Display:
  - Interview header
  - Instructions
  - Preparation tips
  - Question progress
  ↓
View first question
  ↓
Options:
  - Show/hide answer tips
  - Start recording
END
```

**Pages Involved:**
- `/interview/:pathId/day/:day` - Interview interface

**API Endpoints:**
- `GET /api/interviews/:pathId/day/:day` - Get interview
  - Output: Interview with questions, tips, instructions

**Interview Structure:**
```javascript
{
  day: number,
  topic: string,
  difficulty: string,
  duration_minutes: number,
  instructions: string[],
  preparation_tips: string[],
  questions: [
    {
      question: string,
      type: string,
      difficulty: string,
      tips: string[]
    }
  ]
}
```

### 5.2 Record Answer Flow

```
START → Interview Question
  ↓
Click "Start Recording"
  ↓
Request camera/microphone permissions
  ↓
Permission granted?
  ├─ YES → Start video recording
  │   ↓
  │   Show live preview
  │   ↓
  │   Recording timer starts
  │   ↓
  │   User answers question
  │   ↓
  │   Click "Stop Recording"
  │   ↓
  │   Save recording
  │   ↓
  │   Show playback
  │   ↓
  │   Options:
  │   - Re-record
  │   - Save & Continue
  │
  ├─ NO (Camera) → Try audio only
  │   ↓
  │   Audio recording mode
  │   ↓
  │   (Same flow as video)
  │
  └─ NO (Both) → Practice mode
      ↓
      Simulated recording
      ↓
      Timer runs
      ↓
      User practices answer
      ↓
      Mark as complete
END
```

**Recording Modes:**
1. **Video + Audio** - Full interview experience
2. **Audio Only** - Voice recording only
3. **Practice Mode** - No recording, timed practice

**Browser Compatibility:**
- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile: Audio/practice mode

### 5.3 Navigate Interview

```
Interview Navigation:
  ↓
Question progress bar shows:
  - Current question number
  - Total questions
  - Percentage complete
  ↓
Navigation buttons:
  - Previous (disabled on first)
  - Next (enabled after recording)
  - Complete Interview (on last question)
  ↓
Each question includes:
  - Question text
  - Type badge (Technical/Behavioral)
  - Difficulty badge
  - Answer tips (collapsible)
  - Recording interface
  ↓
Complete all questions
  ↓
Return to Learning Path
END
```

---

## 6. Progress Tracking

### 6.1 View Progress

```
START → Dashboard or Learning Path
  ↓
Display progress metrics:
  - Overall completion percentage
  - Days completed / Total days
  - Visual progress bar
  - Topic completion status
  ↓
Progress indicators:
  - ✓ Completed days (green)
  - Current day (blue)
  - Upcoming days (gray)
  ↓
Track across:
  - Multiple learning paths
  - Individual days
  - Quiz scores
  - Interview completions
END
```

**Progress Visualization:**
- Dashboard: Path cards with progress bars
- Learning Path: Overall progress + daily status
- Individual days: Completion checkmarks

### 6.2 Update Progress

```
Progress Update Triggers:
  ↓
1. Mark day complete
   → Update Progress record
   → Set completed = true
   → Set completion_date
  ↓
2. Complete quiz
   → Create QuizAttempt record
   → Store score and weak areas
  ↓
3. Finish interview
   → Mark interview complete
   → (Future: Store recording)
  ↓
All updates:
  → Recalculate progress percentage
  → Update UI in real-time
  → Sync with backend
END
```

**API Endpoints:**
- `GET /api/progress/:pathId` - Get all progress
- `POST /api/progress/` - Update progress
- `GET /api/progress/stats/:userId` - Get user stats

---

## User Journey Examples

### Example 1: Complete Beginner

```
Day 1:
  Register → Select "Beginner"
  ↓
  Create "Python" learning path
  ↓
  View generated 30-day plan
  ↓
  Start Day 1: "Python Basics"
  ↓
  Read documentation
  ↓
  Watch video tutorial
  ↓
  Take quiz (Score: 80%)
  ↓
  Practice AI interview
  ↓
  Mark day complete
  ↓
  Progress: 3% (1/30 days)
```

### Example 2: Intermediate Learner

```
Week 1:
  Login → Dashboard shows 2 active paths
  ↓
  Continue "React" path (Day 5)
  ↓
  Review previous day's weak topics
  ↓
  Complete Day 5 tasks
  ↓
  Take quiz (Score: 90%)
  ↓
  Record AI interview answers
  ↓
  Mark complete
  ↓
  Start "Node.js" path
  ↓
  Progress: React 17%, Node.js 3%
```

### Example 3: Advanced User

```
Daily Routine:
  Login → View all paths
  ↓
  Complete 2-3 days across multiple paths
  ↓
  Focus on weak areas from quizzes
  ↓
  Practice interviews for upcoming job
  ↓
  Track progress across technologies
  ↓
  Overall progress: 45% average
```

---

## Flow Diagrams Summary

### Main User Flows

1. **Onboarding**: Register → Login → Dashboard
2. **Learning**: Create Path → Study Days → Complete
3. **Assessment**: Quiz → Results → Review
4. **Practice**: Interview → Record → Complete
5. **Tracking**: View Progress → Update → Monitor

### Key Interactions

- **Dashboard**: Central hub for all paths
- **Learning Path**: Detailed daily plan
- **Resources**: External and internal links
- **Quizzes**: Knowledge assessment
- **Interviews**: Practical practice
- **Progress**: Visual tracking

---

## Mobile Considerations

### Responsive Flows

All flows adapt to mobile:
- Single column layouts
- Touch-friendly buttons
- Simplified navigation
- Optimized forms
- Mobile-friendly video recording

### Mobile-Specific Features

- Audio-only recording preferred
- Practice mode for limited devices
- Swipe navigation (future)
- Offline progress sync (future)

---

## Error Handling

### Common Error Flows

1. **Network Error**
   - Show error message
   - Retry button
   - Offline indicator

2. **Permission Denied**
   - Explain requirement
   - Provide alternative (practice mode)
   - Help documentation

3. **Invalid Data**
   - Validation messages
   - Clear error indicators
   - Suggested fixes

4. **Session Expired**
   - Redirect to login
   - Preserve state
   - Resume after login

---

## Future Enhancements

### Planned Flows

1. **Social Features**
   - Share progress
   - Compare with peers
   - Study groups

2. **Advanced Tracking**
   - Detailed analytics
   - Learning patterns
   - Recommendations

3. **Gamification**
   - Achievements
   - Streaks
   - Leaderboards

4. **Collaboration**
   - Mentor matching
   - Peer reviews
   - Discussion forums

---

## Conclusion

The TechStudy Tracker provides a comprehensive learning experience through well-designed user flows that guide learners from registration to mastery. Each flow is optimized for usability, accessibility, and engagement.
