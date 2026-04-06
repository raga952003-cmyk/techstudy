import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Card from '../components/Card'
import Input from '../components/Input'
import Button from '../components/Button'
import Alert from '../components/Alert'

const Register = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    full_name: '',
    skill_level: 'beginner'
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await register(formData.email, formData.password, formData.full_name, formData.skill_level)
      navigate('/dashboard')
    } catch (err) {
      setError('Registration failed. Please try again.')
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
      maxWidth: '480px'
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
    selectWrapper: {
      marginBottom: '20px'
    },
    select: {
      width: '100%',
      padding: '12px 16px',
      borderRadius: '8px',
      border: '2px solid #e2e8f0',
      fontSize: '16px',
      outline: 'none',
      cursor: 'pointer',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      color: '#0f172a',
      backgroundColor: '#ffffff',
      transition: 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
      appearance: 'none',
      backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 12 12\'%3E%3Cpath fill=\'%23475569\' d=\'M6 9L1 4h10z\'/%3E%3C/svg%3E")',
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'right 16px center',
      paddingRight: '40px'
    },
    label: {
      display: 'block',
      marginBottom: '8px',
      fontSize: '14px',
      fontWeight: '600',
      color: '#0f172a'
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
            <div style={styles.logo}>🚀</div>
            <h1 style={styles.title}>Create Account</h1>
            <p style={styles.subtitle}>Start your personalized learning journey today</p>
          </div>

          {error && (
            <Alert variant="error" onClose={() => setError('')}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <Input
              type="text"
              label="Full Name"
              placeholder="John Doe"
              value={formData.full_name}
              onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
              icon="👤"
            />
            <Input
              type="email"
              label="Email Address"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              icon="📧"
            />
            <Input
              type="password"
              label="Password"
              placeholder="Create a strong password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
              icon="🔒"
            />
            
            <div style={styles.selectWrapper}>
              <label style={styles.label}>Skill Level</label>
              <select
                value={formData.skill_level}
                onChange={(e) => setFormData({ ...formData, skill_level: e.target.value })}
                style={styles.select}
                onFocus={(e) => {
                  e.target.style.borderColor = '#2563eb'
                  e.target.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)'
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e2e8f0'
                  e.target.style.boxShadow = 'none'
                }}
              >
                <option value="beginner">🌱 Beginner - Just starting out</option>
                <option value="intermediate">🚀 Intermediate - Some experience</option>
                <option value="advanced">⭐ Advanced - Experienced professional</option>
              </select>
            </div>

            <Button type="submit" fullWidth disabled={loading}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>

          <div style={styles.footer}>
            Already have an account?{' '}
            <Link 
              to="/login" 
              style={styles.link}
              onMouseEnter={(e) => e.target.style.color = '#1e40af'}
              onMouseLeave={(e) => e.target.style.color = '#2563eb'}
            >
              Sign In
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Register
