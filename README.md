# TechStudy Tracker

> A modern, professional learning platform for IT professionals with personalized learning paths, AI-powered interviews, and comprehensive progress tracking.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## ✨ Features

- 🎯 **Personalized Learning Paths** - AI-generated study plans tailored to your skill level
- 📚 **Comprehensive Content** - Curated learning materials from trusted sources
- 🤖 **AI Interviews** - Practice with AI-powered technical interviews
- 📊 **Progress Tracking** - Visual dashboards to monitor your learning journey
- ✅ **Interactive Quizzes** - Test your knowledge with topic-specific quizzes
- 🎨 **Modern UI/UX** - Clean, professional design with white and blue theme
- 📱 **Responsive Design** - Seamless experience across all devices
- ♿ **Accessible** - WCAG AA compliant for inclusive learning

## 🎨 Design System

The application features a clean, modern design system with:
- **Color Theme**: Professional white and blue palette
- **Typography**: System fonts for optimal readability
- **Components**: Reusable, accessible UI components
- **Responsive**: Mobile-first, fluid layouts

For detailed design documentation, see:
- [Design System Documentation](docs/DESIGN_SYSTEM.md)
- [UI/UX Implementation Guide](docs/UI_UX_GUIDE.md)

## 🏗️ Project Structure

```
techstudy-tracker/
├── frontend/              # React frontend application
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Page components
│   │   ├── context/      # React context providers
│   │   ├── styles/       # Theme and global styles
│   │   └── main.jsx      # Application entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── backend/              # FastAPI backend application
│   ├── app/
│   │   ├── api/         # API route handlers
│   │   ├── services/    # Business logic services
│   │   ├── utils/       # Utility functions
│   │   ├── models.py    # Database models
│   │   ├── schemas.py   # Pydantic schemas
│   │   └── main.py      # FastAPI application
│   ├── requirements.txt
│   └── init_db.py
├── docs/                # Documentation
│   ├── API.md
│   ├── SETUP.md
│   ├── DESIGN_SYSTEM.md
│   └── UI_UX_GUIDE.md
├── QUICKSTART.md
└── README.md
```

## 🚀 Tech Stack

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite 5
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: CSS Variables with modern theme system
- **Charts**: Recharts
- **Calendar**: React Calendar

### Backend
- **Framework**: FastAPI
- **Database**: SQLite (development) / PostgreSQL (production)
- **ORM**: SQLAlchemy
- **Authentication**: JWT tokens
- **LLM Integration**: Mistral AI / OpenAI GPT
- **Web Scraping**: BeautifulSoup4
- **Vector DB**: FAISS with BGE embeddings

### DevOps
- **Containerization**: Docker & Docker Compose
- **Development**: Hot reload (backend), HMR (frontend)
- **Environment**: Multi-service orchestration

## 📋 Prerequisites

- **Node.js** 18+ and npm
- **Python** 3.9+
- **Git**

## 🛠️ Installation & Setup

### Option 1: Docker (Recommended) 🐳

The fastest way to get started with full development environment:

```bash
# 1. Clone and setup
git clone <repository-url>
cd techstudy-tracker
cp .env.example .env

# 2. Start all services
docker-compose up --build

# 3. Initialize database
docker-compose exec backend python init_db.py

# 4. Access application
# Frontend: http://localhost:5173
# Backend: http://localhost:8000
# API Docs: http://localhost:8000/api/docs
# Component Showcase: http://localhost:5173/showcase
```

See [DOCKER_QUICKSTART.md](DOCKER_QUICKSTART.md) for detailed Docker setup.

### Option 2: Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd techstudy-tracker
   ```

2. **Backend Setup**
   ```bash
   cd backend
   python -m venv venv
   
   # On Windows
   venv\Scripts\activate
   
   # On macOS/Linux
   source venv/bin/activate
   
   pip install -r requirements.txt
   python init_db.py
   ```

3. **Configure Environment**
   ```bash
   cp .env.example .env
   # Edit .env with your API keys
   ```

4. **Start Backend Server**
   ```bash
   uvicorn app.main:app --reload --port 8080
   ```

5. **Frontend Setup** (in a new terminal)
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

6. **Access the Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8080
   - API Documentation: http://localhost:8080/api/docs

For detailed setup instructions, see [SETUP.md](docs/SETUP.md)

## 📖 Documentation

### Getting Started
- **[QUICK_REFERENCE.md](QUICK_REFERENCE.md)** - Quick reference card
- **[DOCKER_QUICKSTART.md](DOCKER_QUICKSTART.md)** - 5-minute Docker setup
- **[QUICKSTART.md](QUICKSTART.md)** - Quick start guide
- **[SETUP.md](docs/SETUP.md)** - Detailed setup instructions

### Modernization (New!)
- **[MODERNIZATION_COMPLETE.md](MODERNIZATION_COMPLETE.md)** - Modernization summary
- **[MODERNIZATION_GUIDE.md](docs/MODERNIZATION_GUIDE.md)** - Complete modernization guide
- **[COMPONENT_LIBRARY.md](docs/COMPONENT_LIBRARY.md)** - Component documentation
- **[DOCKER_SETUP.md](docs/DOCKER_SETUP.md)** - Docker deployment guide
- **[ACCESSIBILITY_CHECKLIST.md](docs/ACCESSIBILITY_CHECKLIST.md)** - WCAG compliance

### Architecture & Design
- **[API.md](docs/API.md)** - API documentation
- **[DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)** - Design system documentation
- **[UI_UX_GUIDE.md](docs/UI_UX_GUIDE.md)** - UI/UX implementation guide
- **[USER_FLOWS.md](docs/USER_FLOWS.md)** - Complete user flows and journeys
- **[DATA_MODELS.md](docs/DATA_MODELS.md)** - Database models and data structures
- **[ARCHITECTURE_OVERVIEW.md](docs/ARCHITECTURE_OVERVIEW.md)** - System architecture

## 🎯 Core Features

### 1. Learning Path Generation
- AI-powered curriculum creation
- Skill level assessment
- Technology-specific content
- Daily study plans

### 2. Interactive Learning
- Curated learning resources
- Video tutorials and articles
- Hands-on exercises
- Code examples

### 3. Knowledge Assessment
- Topic-specific quizzes
- Multiple choice questions
- Instant feedback
- Score tracking

### 4. AI Interviews
- Simulated technical interviews
- Real-time AI responses
- Interview feedback
- Practice scenarios

### 5. Progress Tracking
- Visual progress dashboards
- Completion statistics
- Learning streaks
- Achievement badges

## 🎨 UI Components

The application includes a comprehensive component library with 15+ production-ready components:

**Core Components:**
- **Button** - 6 variants (primary, secondary, outline, success, danger, ghost), 3 sizes
- **Input** - Form inputs with labels, icons, and validation
- **Card** - Content containers with hover effects and shadows
- **Modal** - 5 sizes, keyboard accessible, ESC to close
- **Tabs** - With icons, animations, and ARIA support
- **Tooltip** - 4 positions with configurable delay

**Feedback Components:**
- **Alert** - 4 variants (success, warning, danger, info) with dismiss
- **Badge** - 6 variants, 3 sizes for status indicators
- **ProgressBar** - Visual progress tracking with labels
- **LoadingSpinner** - 4 sizes, 3 colors for loading states

**Layout Components:**
- **Navbar** - Navigation header with user profile
- **Container** - Responsive layout wrapper
- **PrivateRoute** - Authentication guard

**Interactive Demo:**
Visit `/showcase` to see all components in action with live examples!

See [COMPONENT_LIBRARY.md](docs/COMPONENT_LIBRARY.md) for complete documentation.

## 🔒 Security

- JWT-based authentication
- Password hashing with bcrypt
- CORS configuration
- Input validation
- SQL injection prevention
- XSS protection

## 🌐 Browser Support

- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Design

The application is fully responsive and optimized for:
- 📱 Mobile devices (< 768px)
- 📱 Tablets (768px - 1024px)
- 💻 Desktops (> 1024px)

## ♿ Accessibility

- WCAG AA compliant
- Keyboard navigation support
- Screen reader friendly
- Proper semantic HTML
- Clear focus indicators
- Sufficient color contrast

## 🚧 Development

### Running Tests
```bash
# Frontend tests (when configured)
cd frontend
npm test

# Backend tests (when configured)
cd backend
pytest
```

### Building for Production
```bash
# Frontend build
cd frontend
npm run build

# Backend deployment
cd backend
# Configure production settings in .env
uvicorn app.main:app --host 0.0.0.0 --port 8080
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Design inspiration from modern SaaS applications
- UI components inspired by Tailwind CSS
- Icons from emoji set
- Community feedback and contributions

## 📧 Support

For support, questions, or feedback:
- Create an issue in the repository
- Check the documentation
- Review the FAQ section

## 🗺️ Roadmap

### Phase 1 (Current)
- ✅ User authentication
- ✅ Learning path generation
- ✅ Quiz system
- ✅ Progress tracking
- ✅ Modern UI/UX redesign

### Phase 2 (Planned)
- 🔄 Dark mode support
- 🔄 Advanced analytics
- 🔄 Social features
- 🔄 Mobile app
- 🔄 Gamification

### Phase 3 (Future)
- 📅 Live coding sessions
- 📅 Mentor matching
- 📅 Certification paths
- 📅 Team learning
- 📅 API integrations

---

Made with ❤️ for IT professionals worldwide
