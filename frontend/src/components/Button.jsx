const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  onClick, 
  type = 'button', 
  disabled = false, 
  fullWidth = false,
  icon,
  iconPosition = 'left'
}) => {
  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    border: 'none',
    fontWeight: '600',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
    width: fullWidth ? '100%' : 'auto',
    opacity: disabled ? 0.6 : 1,
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    outline: 'none',
    position: 'relative',
    overflow: 'hidden'
  }

  const sizes = {
    sm: {
      padding: '8px 16px',
      fontSize: '14px',
      borderRadius: '6px',
      minHeight: '36px'
    },
    md: {
      padding: '12px 24px',
      fontSize: '16px',
      borderRadius: '8px',
      minHeight: '44px'
    },
    lg: {
      padding: '14px 28px',
      fontSize: '18px',
      borderRadius: '10px',
      minHeight: '52px'
    }
  }

  const variants = {
    primary: {
      background: '#0066CC',
      color: '#ffffff',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
      hover: {
        background: '#0052A3',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
        transform: 'translateY(-1px)'
      }
    },
    secondary: {
      background: '#ffffff',
      color: '#0066CC',
      border: '2px solid #0066CC',
      boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      hover: {
        background: '#E6F2FF',
        transform: 'translateY(-1px)'
      }
    },
    outline: {
      background: 'transparent',
      color: '#475569',
      border: '2px solid #e2e8f0',
      hover: {
        background: '#f8fafc',
        borderColor: '#cbd5e1'
      }
    },
    success: {
      background: '#10b981',
      color: '#ffffff',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      hover: {
        background: '#059669',
        transform: 'translateY(-1px)'
      }
    },
    danger: {
      background: '#ef4444',
      color: '#ffffff',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      hover: {
        background: '#dc2626',
        transform: 'translateY(-1px)'
      }
    },
    ghost: {
      background: 'transparent',
      color: '#475569',
      hover: {
        background: '#f1f5f9'
      }
    }
  }

  const handleMouseEnter = (e) => {
    if (!disabled && variants[variant].hover) {
      Object.assign(e.target.style, variants[variant].hover)
    }
  }

  const handleMouseLeave = (e) => {
    if (!disabled) {
      e.target.style.background = variants[variant].background
      e.target.style.transform = 'translateY(0)'
      if (variants[variant].boxShadow) {
        e.target.style.boxShadow = variants[variant].boxShadow
      }
    }
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{ ...baseStyles, ...sizes[size], ...variants[variant] }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={(e) => {
        if (!disabled) {
          e.target.style.boxShadow = '0 0 0 3px rgba(0, 102, 204, 0.2)'
        }
      }}
      onBlur={(e) => {
        if (!disabled && variants[variant].boxShadow) {
          e.target.style.boxShadow = variants[variant].boxShadow
        }
      }}
    >
      {icon && iconPosition === 'left' && <span>{icon}</span>}
      {children}
      {icon && iconPosition === 'right' && <span>{icon}</span>}
    </button>
  )
}

export default Button
