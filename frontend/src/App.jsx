import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Dashboard from './pages/Dashboard'
import LearningPath from './pages/LearningPath'
import Quiz from './pages/Quiz'
import AIInterview from './pages/AIInterview'
import ComponentShowcase from './pages/ComponentShowcase'
import PrivateRoute from './components/PrivateRoute'

function App() {
  return (
    <AuthProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/showcase" element={<ComponentShowcase />} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/learning-path/:id" element={<PrivateRoute><LearningPath /></PrivateRoute>} />
          <Route path="/quiz/:pathId/day/:day" element={<PrivateRoute><Quiz /></PrivateRoute>} />
          <Route path="/interview/:pathId/day/:day" element={<PrivateRoute><AIInterview /></PrivateRoute>} />
          <Route path="/" element={<Navigate to="/dashboard" />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
