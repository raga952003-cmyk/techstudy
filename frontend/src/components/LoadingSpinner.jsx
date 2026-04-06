const LoadingSpinner = ({ size = 'md', color = 'primary', message = '' }) => {
  const sizes = {
    sm: '24px',
    md: '40px',
    lg: '56px',
    xl: '72px'
  }

  const colors = {
    primary: '#0066CC',
    white: '#ffffff',
    gray: '#64748b'
  }

  const borderColor = color === 'white' ? 'rgba(255, 255, 255, 0.2)' : '#e2e8f0'
  const spinnerColor = colors[color] || colors.primary

  return (
    <div style={{ 
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '16px',
      padding: '20px'
    }}>
      <div style={{
        width: sizes[size],
        height: sizes[size],
        border: `4px solid ${borderColor}`,
        borderTop: `4px solid ${spinnerColor}`,
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite'
      }} />
      {message && (
        <p style={{ 
          color: color === 'white' ? '#ffffff' : '#475569',
          fontSize: '16px',
          fontWeight: '600',
          textAlign: 'center'
        }}>
          {message}
        </p>
      )}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}

export default LoadingSpinner
