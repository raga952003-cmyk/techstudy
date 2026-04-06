const Badge = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  rounded = true 
}) => {
  const sizes = {
    sm: {
      padding: '4px 10px',
      fontSize: '12px'
    },
    md: {
      padding: '6px 14px',
      fontSize: '14px'
    },
    lg: {
      padding: '8px 18px',
      fontSize: '16px'
    }
  }

  const variants = {
    primary: {
      background: '#E6F2FF',
      color: '#0052A3',
      border: '1px solid #66A3E0'
    },
    success: {
      background: '#d1fae5',
      color: '#065f46',
      border: '1px solid #6ee7b7'
    },
    warning: {
      background: '#fef3c7',
      color: '#92400e',
      border: '1px solid #fcd34d'
    },
    danger: {
      background: '#fee2e2',
      color: '#991b1b',
      border: '1px solid #fca5a5'
    },
    info: {
      background: '#e0f2fe',
      color: '#075985',
      border: '1px solid #7dd3fc'
    },
    neutral: {
      background: '#f1f5f9',
      color: '#475569',
      border: '1px solid #cbd5e1'
    }
  }

  const styles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '600',
    borderRadius: rounded ? '9999px' : '6px',
    whiteSpace: 'nowrap',
    ...sizes[size],
    ...variants[variant]
  }

  return <span style={styles}>{children}</span>
}

export default Badge
