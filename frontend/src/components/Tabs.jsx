import { useState } from 'react'

const Tabs = ({ tabs, defaultTab = 0, onChange }) => {
  const [activeTab, setActiveTab] = useState(defaultTab)

  const handleTabClick = (index) => {
    setActiveTab(index)
    if (onChange) {
      onChange(index)
    }
  }

  const styles = {
    container: {
      width: '100%'
    },
    tabList: {
      display: 'flex',
      borderBottom: '2px solid #e2e8f0',
      gap: '4px',
      marginBottom: '24px'
    },
    tab: (isActive) => ({
      padding: '12px 24px',
      background: 'transparent',
      border: 'none',
      borderBottom: `3px solid ${isActive ? '#0066CC' : 'transparent'}`,
      color: isActive ? '#0066CC' : '#64748b',
      fontSize: '16px',
      fontWeight: isActive ? '600' : '500',
      cursor: 'pointer',
      transition: 'all 200ms',
      position: 'relative',
      marginBottom: '-2px'
    }),
    tabPanel: {
      animation: 'fadeIn 300ms ease-out'
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.tabList} role="tablist">
        {tabs.map((tab, index) => (
          <button
            key={index}
            role="tab"
            aria-selected={activeTab === index}
            aria-controls={`tabpanel-${index}`}
            id={`tab-${index}`}
            style={styles.tab(activeTab === index)}
            onClick={() => handleTabClick(index)}
            onMouseEnter={(e) => {
              if (activeTab !== index) {
                e.target.style.color = '#0f172a'
                e.target.style.background = '#f8fafc'
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== index) {
                e.target.style.color = '#64748b'
                e.target.style.background = 'transparent'
              }
            }}
          >
            {tab.icon && <span style={{ marginRight: '8px' }}>{tab.icon}</span>}
            {tab.label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`tabpanel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
        style={styles.tabPanel}
      >
        {tabs[activeTab].content}
      </div>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

export default Tabs
