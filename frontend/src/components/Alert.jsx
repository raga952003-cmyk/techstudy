const Alert = ({ 
  children, 
  variant = 'info', 
  onClose,
  icon 
}) => {
  const variants = {
    success: {
      background: '#d1fae5',
      color: '#065f46',
      border: '1px solid #6ee7b7',
      icon: '✓'
    },
    error: {
      background: '#fee2e2',
      color: '#991b1b',
      border: '1px solid #fca5a5',
      icon: '✕'
    },
    warning: {
      background: '#fef3c7',
      color: '#92400e',
      border: '1px solid #fcd34d',
      icon: '⚠'
    },
    info: {
      background: '#dbeafe',
      color: '#1e40af',
      border: '1px solid #93c5fd',
      icon: 'ℹ'
    }
  }

  const styles = {
    container: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px',
      padding: '14px 16px',
      borderRadius: '8px',
      marginBottom: '16px',
      ...variants[variant]
    },
    icon: {
      fontSize: '18px',
      fontWeight: '700',
      flexShrink: 0
    },
    content: {
      flex: 1,
      fontSize: '14px',
      lineHeight: '1.5'
    },
    closeButton: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      fontSize: '18px',
      color: 'inherit',
      padding: '0',
      marginLeft: '8px',
      opacity: 0.7,
      transition: 'opacity 200ms'
    }
  }

  return (
    <div style={styles.container} role="alert">
      <span style={styles.icon}>{icon || variants[variant].icon}</span>
      <div style={styles.content}>{children}</div>
      {onClose && (
        <button
          style={styles.closeButton}
          onClick={onClose}
          onMouseEnter={(e) => e.target.style.opacity = '1'}
          onMouseLeave={(e) => e.target.style.opacity = '0.7'}
          aria-label="Close alert"
        >
          ×
        </button>
      )}
    </div>
  )
}

export default Alert
