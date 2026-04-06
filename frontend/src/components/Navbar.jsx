import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Button from './Button'
import Container from './Container'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const styles = {
    navbar: {
      background: '#ffffff',
      borderBottom: '1px solid #e2e8f0',
      padding: '16px 0',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)'
    },
    content: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '20px'
    },
    brand: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      cursor: 'pointer',
      textDecoration: 'none'
    },
    logo: {
      fontSize: '28px'
    },
    brandText: {
      fontSize: '20px',
      fontWeight: '700',
      color: '#0066CC',
      margin: 0
    },
    userSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px'
    },
    userInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '8px 16px',
      background: '#f8fafc',
      borderRadius: '8px',
      border: '1px solid #e2e8f0'
    },
    avatar: {
      width: '32px',
      height: '32px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #0066CC 0%, #0ea5e9 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#ffffff',
      fontWeight: '700',
      fontSize: '14px'
    },
    userName: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#0f172a'
    }
  }

  const getInitials = (name) => {
    if (!name) return '?'
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }

  return (
    <nav style={styles.navbar}>
      <Container>
        <div style={styles.content}>
          <div style={styles.brand} onClick={() => navigate('/dashboard')}>
            <span style={styles.logo}>📚</span>
            <h1 style={styles.brandText}>TechStudy</h1>
          </div>
          
          {user && (
            <div style={styles.userSection}>
              <div style={styles.userInfo}>
                <div style={styles.avatar}>
                  {getInitials(user.full_name || user.email)}
                </div>
                <span style={styles.userName}>
                  {user.full_name || user.email}
                </span>
              </div>
              <Button variant="outline" size="sm" onClick={logout}>
                Logout
              </Button>
            </div>
          )}
        </div>
      </Container>
    </nav>
  )
}

export default Navbar
