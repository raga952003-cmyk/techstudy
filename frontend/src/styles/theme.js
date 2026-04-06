export const theme = {
  colors: {
    // Primary Blue Palette - Professional Blue (#0066CC)
    primary: '#0066CC',        // Main brand blue
    primaryLight: '#3385D6',   // Lighter blue
    primaryDark: '#0052A3',    // Darker blue
    primaryLighter: '#66A3E0', // Very light blue
    primaryDarker: '#003D7A',  // Very dark blue
    
    // Accent Blues
    accent: '#0ea5e9',         // Sky-500
    accentLight: '#38bdf8',    // Sky-400
    accentDark: '#0284c7',     // Sky-600
    
    // Neutrals (White & Grays)
    white: '#ffffff',
    background: '#f8fafc',     // Slate-50
    surface: '#ffffff',
    surfaceHover: '#f1f5f9',   // Slate-100
    
    // Text Colors
    textPrimary: '#0f172a',    // Slate-900
    textSecondary: '#475569',  // Slate-600
    textTertiary: '#94a3b8',   // Slate-400
    
    // Borders
    border: '#e2e8f0',         // Slate-200
    borderLight: '#f1f5f9',    // Slate-100
    borderDark: '#cbd5e1',     // Slate-300
    
    // Status Colors
    success: '#10b981',        // Green-500
    successLight: '#d1fae5',   // Green-100
    warning: '#f59e0b',        // Amber-500
    warningLight: '#fef3c7',   // Amber-100
    danger: '#ef4444',         // Red-500
    dangerLight: '#fee2e2',    // Red-100
    info: '#3b82f6',           // Blue-500
    infoLight: '#dbeafe',      // Blue-100
  },
  
  shadows: {
    xs: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    sm: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)',
  },
  
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px',
    '3xl': '64px',
  },
  
  borderRadius: {
    sm: '6px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    '2xl': '24px',
    full: '9999px',
  },
  
  typography: {
    fontFamily: {
      sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      mono: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace',
    },
    fontSize: {
      xs: '12px',
      sm: '14px',
      base: '16px',
      lg: '18px',
      xl: '20px',
      '2xl': '24px',
      '3xl': '30px',
      '4xl': '36px',
      '5xl': '48px',
    },
    fontWeight: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
    lineHeight: {
      tight: '1.25',
      normal: '1.5',
      relaxed: '1.75',
    },
  },
  
  transitions: {
    fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
    base: '200ms cubic-bezier(0.4, 0, 0.2, 1)',
    slow: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
  },
}
