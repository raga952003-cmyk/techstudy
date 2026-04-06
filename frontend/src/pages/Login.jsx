import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Card from '../components/Card'
import Input from '../components/Input'
import Button from '../components/Button'
import Alert from '../components/Alert'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await login(email, password)
      navigate('/dashboard')
    } catch (err) {
      setError('Invalid email or password. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const styles = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      background: 'linear-gradient(135deg, #2563eb 0%, #0ea5e9 100%)',
      position: 'relative',
      overflow: 'hidden'
    },
    decorativeCircle1: {
      position: 'absolute',
      width: '500px',
      height: '500px',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.1)',
      top: '-250px',
      right: '-250px',
      pointerEvents: 'none'
    },
    decorativeCircle2: {
      position: 'absolute',
      width: '400px',
      height: '400px',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.05)',
      bottom: '-200px',
      left: '-200px',
      pointerEvents: 'none'
    },
    cardWrapper: {
      position: 'relative',
      zIndex: 1,
      width: '100%',
      maxWidth: '440px'
    },
    header: {
      textAlign: 'center',
      marginBottom: '32px'
    },
    logo: {
      fontSize: '48px',
      marginBottom: '16px'
    },
    title: {
      fontSize: '28px',
      fontWeight: '700',
      color: '#0f172a',
      marginBottom: '8px'
    },
    subtitle: {
      color: '#475569',
      fontSize: '15px'
    },
    footer: {
      textAlign: 'center',
      marginTop: '24px',
      padding: '20px 0',
      borderTop: '1px solid #e2e8f0',
      color: '#475569',
      fontSize: '14px'
    },
    link: {
      color: '#2563eb',
      textDecoration: 'none',
      fontWeight: '600',
      transition: 'color 200ms'
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.decorativeCircle1} />
      <div style={styles.decorativeCircle2} />
      
      <div style={styles.cardWrapper}>
        <Card shadow="xl" padding="xl">
          <div style={styles.header}>
            <div style={styles.logo}>📚</div>
            <h1 style={styles.title}>Welcome Back</h1>
            <p style={styles.subtitle}>Sign in to continue your learning journey</p>
          </div>

          {error && (
            <Alert variant="error" onClose={() => setError('')}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <Input
              type="email"
              label="Email Address"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              icon="📧"
            />
            <Input
              type="password"
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              icon="🔒"
            />
            
            <div style={{ textAlign: 'right', marginBottom: '20px' }}>
              <Link 
                to="/forgot-password" 
                style={{ 
                  color: '#2563eb', 
                  textDecoration: 'none', 
                  fontSize: '14px',
                  fontWeight: '600'
                }}
                onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
              >
                Forgot password?
              </Link>
            </div>
            
            <Button type="submit" fullWidth disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div style={styles.footer}>
            Don't have an account?{' '}
            <Link 
              to="/register" 
              style={styles.link}
              onMouseEnter={(e) => e.target.style.color = '#1e40af'}
              onMouseLeave={(e) => e.target.style.color = '#2563eb'}
            >
              Create Account
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Login
