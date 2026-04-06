import { useState } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import axios from 'axios'
import Card from '../components/Card'
import Input from '../components/Input'
import Button from '../components/Button'
import Alert from '../components/Alert'

const ResetPassword = () => {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  const navigate = useNavigate()
  
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long')
      return
    }

    if (!token) {
      setError('Invalid or missing reset token')
      return
    }

    setLoading(true)
    
    try {
      await axios.post('/api/auth/reset-password', { token, new_password: password })
      alert('Password reset successful! You can now login with your new password.')
      navigate('/login')
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to reset password. The link may have expired.')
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
    },
    passwordHint: {
      fontSize: '13px',
      color: '#6b7280',
      marginTop: '8px',
      marginBottom: '16px'
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.decorativeCircle1} />
      <div style={styles.decorativeCircle2} />
      
      <div style={styles.cardWrapper}>
        <Card shadow="xl" padding="xl">
          <div style={styles.header}>
            <div style={styles.logo}>🔐</div>
            <h1 style={styles.title}>Reset Password</h1>
            <p style={styles.subtitle}>Enter your new password below</p>
          </div>

          {error && (
            <Alert variant="error" onClose={() => setError('')}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <Input
              type="password"
              label="New Password"
              placeholder="Enter new password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              icon="🔒"
            />
            <Input
              type="password"
              label="Confirm Password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              icon="🔒"
            />
            <p style={styles.passwordHint}>
              Password must be at least 6 characters long
            </p>
            <Button type="submit" fullWidth disabled={loading}>
              {loading ? 'Resetting...' : 'Reset Password'}
            </Button>
          </form>

          <div style={styles.footer}>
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

export default ResetPassword
