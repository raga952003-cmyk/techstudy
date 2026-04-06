const Card = ({ 
  children, 
  onClick, 
  hover = false, 
  padding = 'lg',
  shadow = 'md',
  border = false,
  className = '',
  id
}) => {
  const paddingSizes = {
    sm: '16px',
    md: '20px',
    lg: '24px',
    xl: '32px'
  }

  const shadows = {
    none: 'none',
    sm: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)'
  }

  const styles = {
    background: '#ffffff',
    borderRadius: '12px',
    padding: paddingSizes[padding],
    boxShadow: shadows[shadow],
    border: border ? '1px solid #e2e8f0' : 'none',
    transition: 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
    cursor: onClick ? 'pointer' : 'default',
    position: 'relative',
    overflow: 'hidden'
  }

  const handleMouseEnter = (e) => {
    if (hover || onClick) {
      e.currentTarget.style.transform = 'translateY(-4px)'
      e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)'
      if (border) {
        e.currentTarget.style.borderColor = '#cbd5e1'
      }
    }
  }

  const handleMouseLeave = (e) => {
    if (hover || onClick) {
      e.currentTarget.style.transform = 'translateY(0)'
      e.currentTarget.style.boxShadow = shadows[shadow]
      if (border) {
        e.currentTarget.style.borderColor = '#e2e8f0'
      }
    }
  }

  return (
    <div
      id={id}
      className={className}
      style={styles}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  )
}

export default Card
