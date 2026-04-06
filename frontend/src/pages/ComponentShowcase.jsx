import { useState } from 'react'
import Container from '../components/Container'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'
import Badge from '../components/Badge'
import Alert from '../components/Alert'
import LoadingSpinner from '../components/LoadingSpinner'
import ProgressBar from '../components/ProgressBar'
import Modal from '../components/Modal'
import Tabs from '../components/Tabs'
import Tooltip from '../components/Tooltip'

const ComponentShowcase = () => {
  const [showModal, setShowModal] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [showAlert, setShowAlert] = useState(true)

  const styles = {
    page: {
      minHeight: '100vh',
      padding: '40px 0',
      background: '#f8fafc'
    },
    header: {
      marginBottom: '48px',
      textAlign: 'center'
    },
    title: {
      fontSize: '48px',
      fontWeight: '700',
      color: '#0f172a',
      marginBottom: '16px'
    },
    subtitle: {
      fontSize: '20px',
      color: '#64748b',
      maxWidth: '600px',
      margin: '0 auto'
    },
    section: {
      marginBottom: '48px'
    },
    sectionTitle: {
      fontSize: '28px',
      fontWeight: '700',
      color: '#0f172a',
      marginBottom: '24px',
      paddingBottom: '12px',
      borderBottom: '2px solid #e2e8f0'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '24px',
      marginBottom: '24px'
    },
    colorPalette: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
      gap: '16px'
    },
    colorSwatch: (color) => ({
      height: '100px',
      background: color,
      borderRadius: '8px',
      border: '1px solid #e2e8f0',
      display: 'flex',
      alignItems: 'flex-end',
      padding: '12px',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
    }),
    colorLabel: {
      fontSize: '12px',
      fontWeight: '600',
      color: '#ffffff',
      textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
      background: 'rgba(0, 0, 0, 0.3)',
      padding: '4px 8px',
      borderRadius: '4px'
    },
    buttonGroup: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '12px',
      marginBottom: '16px'
    },
    componentDemo: {
      padding: '24px',
      background: '#ffffff',
      borderRadius: '12px',
      border: '1px solid #e2e8f0'
    }
  }

  const colors = [
    { name: 'Primary', value: '#0066CC' },
    { name: 'Primary Light', value: '#3385D6' },
    { name: 'Primary Dark', value: '#0052A3' },
    { name: 'White', value: '#FFFFFF' },
    { name: 'Background', value: '#F8FAFC' },
    { name: 'Success', value: '#10B981' },
    { name: 'Warning', value: '#F59E0B' },
    { name: 'Danger', value: '#EF4444' },
    { name: 'Info', value: '#3B82F6' }
  ]

  const tabContent = [
    {
      label: 'Overview',
      icon: '📋',
      content: (
        <div>
          <h3 style={{ marginBottom: '16px' }}>Component Library Overview</h3>
          <p style={{ color: '#64748b', lineHeight: '1.75' }}>
            This is a comprehensive component library built with React and modern design principles.
            All components follow accessibility guidelines and are fully responsive.
          </p>
        </div>
      )
    },
    {
      label: 'Usage',
      icon: '💡',
      content: (
        <div>
          <h3 style={{ marginBottom: '16px' }}>How to Use</h3>
          <p style={{ color: '#64748b', lineHeight: '1.75' }}>
            Import components from the components directory and use them in your React applications.
            Each component accepts props for customization and follows consistent naming conventions.
          </p>
        </div>
      )
    },
    {
      label: 'Guidelines',
      icon: '📖',
      content: (
        <div>
          <h3 style={{ marginBottom: '16px' }}>Design Guidelines</h3>
          <p style={{ color: '#64748b', lineHeight: '1.75' }}>
            Follow the design system guidelines for consistent spacing, colors, and typography.
            Use semantic HTML and ensure all interactive elements are keyboard accessible.
          </p>
        </div>
      )
    }
  ]

  return (
    <div style={styles.page}>
      <Container>
        <div style={styles.header}>
          <h1 style={styles.title}>Component Showcase</h1>
          <p style={styles.subtitle}>
            Professional UI components with white and blue theme
          </p>
        </div>

        {/* Color Palette */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Color Palette</h2>
          <div style={styles.colorPalette}>
            {colors.map((color) => (
              <div key={color.name} style={styles.colorSwatch(color.value)}>
                <span style={styles.colorLabel}>{color.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Buttons */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Buttons</h2>
          <Card padding="lg">
            <h3 style={{ marginBottom: '16px' }}>Variants</h3>
            <div style={styles.buttonGroup}>
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="success">Success</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="ghost">Ghost</Button>
            </div>

            <h3 style={{ marginBottom: '16px', marginTop: '24px' }}>Sizes</h3>
            <div style={styles.buttonGroup}>
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>

            <h3 style={{ marginBottom: '16px', marginTop: '24px' }}>States</h3>
            <div style={styles.buttonGroup}>
              <Button disabled>Disabled</Button>
              <Button fullWidth>Full Width</Button>
            </div>
          </Card>
        </section>

        {/* Inputs */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Form Inputs</h2>
          <div style={styles.grid}>
            <Card padding="lg">
              <Input
                label="Email Address"
                type="email"
                placeholder="Enter your email"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                icon="📧"
              />
              <Input
                label="Password"
                type="password"
                placeholder="Enter password"
                icon="🔒"
              />
              <Input
                label="With Error"
                type="text"
                placeholder="Invalid input"
                error="This field is required"
                icon="⚠️"
              />
            </Card>
          </div>
        </section>

        {/* Badges */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Badges</h2>
          <Card padding="lg">
            <div style={styles.buttonGroup}>
              <Badge variant="primary">Primary</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="danger">Danger</Badge>
              <Badge variant="info">Info</Badge>
              <Badge variant="neutral">Neutral</Badge>
            </div>
            <h3 style={{ marginBottom: '16px', marginTop: '24px' }}>Sizes</h3>
            <div style={styles.buttonGroup}>
              <Badge size="sm">Small</Badge>
              <Badge size="md">Medium</Badge>
              <Badge size="lg">Large</Badge>
            </div>
          </Card>
        </section>

        {/* Progress Bars */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Progress Bars</h2>
          <Card padding="lg">
            <ProgressBar value={25} max={100} showLabel />
            <div style={{ marginTop: '16px' }}>
              <ProgressBar value={50} max={100} showLabel />
            </div>
            <div style={{ marginTop: '16px' }}>
              <ProgressBar value={75} max={100} showLabel />
            </div>
            <div style={{ marginTop: '16px' }}>
              <ProgressBar value={100} max={100} showLabel />
            </div>
          </Card>
        </section>

        {/* Alerts */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Alerts</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {showAlert && (
              <>
                <Alert
                  variant="success"
                  title="Success!"
                  message="Your changes have been saved successfully."
                  onClose={() => setShowAlert(false)}
                />
                <Alert
                  variant="warning"
                  title="Warning"
                  message="Please review your information before proceeding."
                />
                <Alert
                  variant="danger"
                  title="Error"
                  message="An error occurred while processing your request."
                />
                <Alert
                  variant="info"
                  title="Information"
                  message="New features are now available in your dashboard."
                />
              </>
            )}
            {!showAlert && (
              <Button onClick={() => setShowAlert(true)}>Show Alerts</Button>
            )}
          </div>
        </section>

        {/* Loading Spinners */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Loading Spinners</h2>
          <div style={styles.grid}>
            <Card padding="lg">
              <LoadingSpinner size="sm" message="Loading..." />
            </Card>
            <Card padding="lg">
              <LoadingSpinner size="md" message="Processing..." />
            </Card>
            <Card padding="lg">
              <LoadingSpinner size="lg" message="Please wait..." />
            </Card>
          </div>
        </section>

        {/* Tabs */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Tabs</h2>
          <Card padding="lg">
            <Tabs tabs={tabContent} />
          </Card>
        </section>

        {/* Modal */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Modal</h2>
          <Card padding="lg">
            <Button onClick={() => setShowModal(true)}>Open Modal</Button>
            <Modal
              isOpen={showModal}
              onClose={() => setShowModal(false)}
              title="Example Modal"
              size="md"
            >
              <p style={{ marginBottom: '16px', color: '#64748b' }}>
                This is a modal dialog. It can contain any content you need.
              </p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <Button variant="outline" onClick={() => setShowModal(false)}>
                  Cancel
                </Button>
                <Button variant="primary" onClick={() => setShowModal(false)}>
                  Confirm
                </Button>
              </div>
            </Modal>
          </Card>
        </section>

        {/* Tooltips */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Tooltips</h2>
          <Card padding="lg">
            <div style={styles.buttonGroup}>
              <Tooltip content="Tooltip on top" position="top">
                <Button variant="outline">Hover Top</Button>
              </Tooltip>
              <Tooltip content="Tooltip on bottom" position="bottom">
                <Button variant="outline">Hover Bottom</Button>
              </Tooltip>
              <Tooltip content="Tooltip on left" position="left">
                <Button variant="outline">Hover Left</Button>
              </Tooltip>
              <Tooltip content="Tooltip on right" position="right">
                <Button variant="outline">Hover Right</Button>
              </Tooltip>
            </div>
          </Card>
        </section>

        {/* Cards */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Cards</h2>
          <div style={styles.grid}>
            <Card padding="lg" shadow="sm" hover>
              <h3 style={{ marginBottom: '12px' }}>Card with Hover</h3>
              <p style={{ color: '#64748b' }}>
                This card has a hover effect. Try hovering over it!
              </p>
            </Card>
            <Card padding="lg" shadow="md" border>
              <h3 style={{ marginBottom: '12px' }}>Card with Border</h3>
              <p style={{ color: '#64748b' }}>
                This card has a border and medium shadow.
              </p>
            </Card>
            <Card padding="lg" shadow="lg">
              <h3 style={{ marginBottom: '12px' }}>Card with Large Shadow</h3>
              <p style={{ color: '#64748b' }}>
                This card has a large shadow for emphasis.
              </p>
            </Card>
          </div>
        </section>
      </Container>
    </div>
  )
}

export default ComponentShowcase
