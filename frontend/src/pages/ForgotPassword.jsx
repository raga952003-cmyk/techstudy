import { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import Card from '../components/Card'
import Input from '../components/Input'
import Button from '../components/Button'
import Alert from '../components/Alert'

const ForgotPassword = () => {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess(false)
    
    try {
      await axios.post('/api/auth/forgot-password', { email })
      setSuccess(true)
      setEmail('')
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to send reset email. Please try again.')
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
      fontSize: '15px',
      lineHeight: '1.6'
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
    },
    successBox: {
      background: '#d1fae5',
      border: '1px solid #10b981',
      borderRadius: '8px',
      padding: '16px',
      marginBottom: '20px'
    },
    successText: {
      color: '#065f46',
      fontSize: '14px',
      lineHeight: '1.6',
      margin: 0
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.decorativeCircle1} />
      <div style={styles.decorativeCircle2} />
      
      <div style={styles.cardWrapper}>
        <Card shadow="xl" padding="xl">
          <div style={styles.header}>
            <div style={styles.logo}>🔑</div>
            <h1 style={styles.title}>Forgot Password?</h1>
            <p style={styles.subtitle}>
              No worries! Enter your email and we'll send you a link to reset your password.
            </p>
          </div>

          {error && (
            <Alert variant="error" onClose={() => setError('')}>
              {error}
            </Alert>
          )}

          {success && (
            <div style={styles.successBox}>
              <p style={styles.successText}>
                ✓ Password reset link sent! Check your email inbox and follow the instructions to reset your password.
              </p>
            </div>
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
            <Button type="submit" fullWidth disabled={loading}>
              {loading ? 'Sending...' : 'Send Reset Link'}
            </Button>
          </form>

          <div style={styles.footer}>
            Remember your password?{' '}
            <Link 
              to="/login" 
              style={styles.link}
              onMouseEnter={(e) => e.target.style.color = '#1e40af'}
              onMouseLeave={(e) => e.target.style.color = '#2563eb'}
            >
              Back to Sign In
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default ForgotPassword
