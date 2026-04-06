const ProgressBar = ({ 
  value = 0, 
  max = 100, 
  size = 'md',
  variant = 'primary',
  showLabel = false,
  label = ''
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

  const sizes = {
    sm: '6px',
    md: '8px',
    lg: '12px'
  }

  const variants = {
    primary: {
      background: '#2563eb',
      gradient: 'linear-gradient(90deg, #3b82f6 0%, #2563eb 100%)'
    },
    success: {
      background: '#10b981',
      gradient: 'linear-gradient(90deg, #34d399 0%, #10b981 100%)'
    },
    warning: {
      background: '#f59e0b',
      gradient: 'linear-gradient(90deg, #fbbf24 0%, #f59e0b 100%)'
    },
    danger: {
      background: '#ef4444',
      gradient: 'linear-gradient(90deg, #f87171 0%, #ef4444 100%)'
    }
  }

  const styles = {
    container: {
      width: '100%'
    },
    labelContainer: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '8px',
      fontSize: '14px',
      color: '#475569',
      fontWeight: '600'
    },
    track: {
      width: '100%',
      height: sizes[size],
      background: '#e2e8f0',
      borderRadius: '9999px',
      overflow: 'hidden',
      position: 'relative'
    },
    bar: {
      height: '100%',
      width: `${percentage}%`,
      background: variants[variant].gradient,
      borderRadius: '9999px',
      transition: 'width 300ms cubic-bezier(0.4, 0, 0.2, 1)',
      position: 'relative',
      overflow: 'hidden'
    }
  }

  return (
    <div style={styles.container}>
      {(showLabel || label) && (
        <div style={styles.labelContainer}>
          <span>{label}</span>
          <span>{Math.round(percentage)}%</span>
        </div>
      )}
      <div style={styles.track}>
        <div style={styles.bar} />
      </div>
    </div>
  )
}

export default ProgressBar
