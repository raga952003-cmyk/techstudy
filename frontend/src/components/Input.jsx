const Input = ({ 
  type = 'text', 
  placeholder, 
  value, 
  onChange, 
  required = false, 
  disabled = false,
  error = '',
  label = '',
  icon,
  size = 'md'
}) => {
  const sizes = {
    sm: {
      padding: icon ? '10px 12px 10px 40px' : '10px 12px',
      fontSize: '14px',
      height: '40px'
    },
    md: {
      padding: icon ? '12px 16px 12px 44px' : '12px 16px',
      fontSize: '16px',
      height: '48px'
    },
    lg: {
      padding: icon ? '14px 18px 14px 48px' : '14px 18px',
      fontSize: '18px',
      height: '56px'
    }
  }

  const styles = {
    container: {
      marginBottom: '20px',
      width: '100%'
    },
    label: {
      display: 'block',
      marginBottom: '8px',
      fontSize: '14px',
      fontWeight: '600',
      color: '#0f172a'
    },
    inputWrapper: {
      position: 'relative',
      width: '100%'
    },
    input: {
      width: '100%',
      ...sizes[size],
      borderRadius: '8px',
      border: `2px solid ${error ? '#ef4444' : '#e2e8f0'}`,
      fontSize: sizes[size].fontSize,
      transition: 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
      outline: 'none',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      color: '#0f172a',
      backgroundColor: disabled ? '#f8fafc' : '#ffffff',
      cursor: disabled ? 'not-allowed' : 'text'
    },
    icon: {
      position: 'absolute',
      left: '14px',
      top: '50%',
      transform: 'translateY(-50%)',
      color: error ? '#ef4444' : '#94a3b8',
      fontSize: '18px',
      pointerEvents: 'none'
    },
    error: {
      marginTop: '6px',
      fontSize: '13px',
      color: '#ef4444',
      display: 'flex',
      alignItems: 'center',
      gap: '4px'
    }
  }

  return (
    <div style={styles.container}>
      {label && <label style={styles.label}>{label}</label>}
      <div style={styles.inputWrapper}>
        {icon && <span style={styles.icon}>{icon}</span>}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          style={styles.input}
          onFocus={(e) => {
            if (!disabled) {
              e.target.style.borderColor = error ? '#ef4444' : '#0066CC'
              e.target.style.boxShadow = error 
                ? '0 0 0 3px rgba(239, 68, 68, 0.1)' 
                : '0 0 0 3px rgba(0, 102, 204, 0.1)'
            }
          }}
          onBlur={(e) => {
            e.target.style.borderColor = error ? '#ef4444' : '#e2e8f0'
            e.target.style.boxShadow = 'none'
          }}
        />
      </div>
      {error && (
        <div style={styles.error}>
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}
    </div>
  )
}

export default Input
