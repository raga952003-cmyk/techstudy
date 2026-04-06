import { useState } from 'react'

const Tooltip = ({ 
  children, 
  content, 
  position = 'top',
  delay = 200 
}) => {
  const [isVisible, setIsVisible] = useState(false)
  const [timeoutId, setTimeoutId] = useState(null)

  const positions = {
    top: {
      bottom: '100%',
      left: '50%',
      transform: 'translateX(-50%) translateY(-8px)',
      marginBottom: '8px'
    },
    bottom: {
      top: '100%',
      left: '50%',
      transform: 'translateX(-50%) translateY(8px)',
      marginTop: '8px'
    },
    left: {
      right: '100%',
      top: '50%',
      transform: 'translateY(-50%) translateX(-8px)',
      marginRight: '8px'
    },
    right: {
      left: '100%',
      top: '50%',
      transform: 'translateY(-50%) translateX(8px)',
      marginLeft: '8px'
    }
  }

  const handleMouseEnter = () => {
    const id = setTimeout(() => {
      setIsVisible(true)
    }, delay)
    setTimeoutId(id)
  }

  const handleMouseLeave = () => {
    if (timeoutId) {
      clearTimeout(timeoutId)
    }
    setIsVisible(false)
  }

  const styles = {
    container: {
      position: 'relative',
      display: 'inline-block'
    },
    tooltip: {
      position: 'absolute',
      background: '#0f172a',
      color: '#ffffff',
      padding: '8px 12px',
      borderRadius: '6px',
      fontSize: '14px',
      fontWeight: '500',
      whiteSpace: 'nowrap',
      zIndex: 10000,
      pointerEvents: 'none',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
      ...positions[position],
      opacity: isVisible ? 1 : 0,
      visibility: isVisible ? 'visible' : 'hidden',
      transition: 'opacity 200ms, visibility 200ms'
    },
    arrow: {
      position: 'absolute',
      width: 0,
      height: 0,
      borderStyle: 'solid',
      ...(position === 'top' && {
        bottom: '-4px',
        left: '50%',
        transform: 'translateX(-50%)',
        borderWidth: '4px 4px 0 4px',
        borderColor: '#0f172a transparent transparent transparent'
      }),
      ...(position === 'bottom' && {
        top: '-4px',
        left: '50%',
        transform: 'translateX(-50%)',
        borderWidth: '0 4px 4px 4px',
        borderColor: 'transparent transparent #0f172a transparent'
      }),
      ...(position === 'left' && {
        right: '-4px',
        top: '50%',
        transform: 'translateY(-50%)',
        borderWidth: '4px 0 4px 4px',
        borderColor: 'transparent transparent transparent #0f172a'
      }),
      ...(position === 'right' && {
        left: '-4px',
        top: '50%',
        transform: 'translateY(-50%)',
        borderWidth: '4px 4px 4px 0',
        borderColor: 'transparent #0f172a transparent transparent'
      })
    }
  }

  return (
    <div 
      style={styles.container}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      <div style={styles.tooltip} role="tooltip">
        {content}
        <div style={styles.arrow} />
      </div>
    </div>
  )
}

export default Tooltip
