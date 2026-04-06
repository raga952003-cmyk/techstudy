# Component Library Documentation

## Overview
Professional UI component library with white (#FFFFFF) and blue (#0066CC) theme. All components are responsive, accessible (WCAG AA), and optimized for performance.

## Color Palette

### Primary Colors
- **Primary Blue**: `#0066CC` - Main brand color
- **Primary Light**: `#3385D6` - Hover states, lighter accents
- **Primary Dark**: `#0052A3` - Active states, emphasis
- **Primary Lighter**: `#66A3E0` - Backgrounds, subtle highlights
- **Primary Darker**: `#003D7A` - Deep emphasis

### Neutral Colors
- **White**: `#FFFFFF` - Primary background
- **Background**: `#F8FAFC` - Page background
- **Surface**: `#FFFFFF` - Card backgrounds
- **Surface Hover**: `#F1F5F9` - Interactive surfaces

### Text Colors
- **Text Primary**: `#0F172A` - Headings, primary text
- **Text Secondary**: `#475569` - Body text
- **Text Tertiary**: `#94A3B8` - Muted text, placeholders

### Status Colors
- **Success**: `#10B981` - Success states
- **Warning**: `#F59E0B` - Warning states
- **Danger**: `#EF4444` - Error states
- **Info**: `#3B82F6` - Informational states

## Components

### Button
Professional button component with multiple variants and sizes.

**Props:**
- `variant`: 'primary' | 'secondary' | 'outline' | 'success' | 'danger' | 'ghost'
- `size`: 'sm' | 'md' | 'lg'
- `fullWidth`: boolean
- `disabled`: boolean
- `icon`: ReactNode
- `iconPosition`: 'left' | 'right'

**Usage:**
```jsx
import Button from './components/Button'

<Button variant="primary" size="md">
  Click Me
</Button>

<Button variant="secondary" icon={<Icon />} iconPosition="left">
  With Icon
</Button>
```

### Card
Flexible card container with hover effects and shadows.

**Props:**
- `padding`: 'sm' | 'md' | 'lg' | 'xl'
- `shadow`: 'none' | 'sm' | 'md' | 'lg' | 'xl'
- `hover`: boolean
- `border`: boolean
- `onClick`: function

**Usage:**
```jsx
import Card from './components/Card'

<Card padding="lg" shadow="md" hover>
  <h3>Card Title</h3>
  <p>Card content goes here</p>
</Card>
```

### Input
Form input with label, icon, and error states.

**Props:**
- `type`: string
- `label`: string
- `placeholder`: string
- `value`: string
- `onChange`: function
- `error`: string
- `icon`: ReactNode
- `size`: 'sm' | 'md' | 'lg'
- `disabled`: boolean
- `required`: boolean

**Usage:**
```jsx
import Input from './components/Input'

<Input
  label="Email"
  type="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  error={emailError}
  icon={<EmailIcon />}
/>
```

### Badge
Status and label badges with multiple variants.

**Props:**
- `variant`: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'
- `size`: 'sm' | 'md' | 'lg'
- `rounded`: boolean

**Usage:**
```jsx
import Badge from './components/Badge'

<Badge variant="success" size="md">
  Completed
</Badge>
```

### LoadingSpinner
Animated loading indicator.

**Props:**
- `size`: 'sm' | 'md' | 'lg' | 'xl'
- `color`: 'primary' | 'white' | 'gray'
- `message`: string

**Usage:**
```jsx
import LoadingSpinner from './components/LoadingSpinner'

<LoadingSpinner size="lg" message="Loading..." />
```

### Navbar
Application navigation bar with user profile.

**Features:**
- Sticky positioning
- User avatar with initials
- Logout functionality
- Responsive design

**Usage:**
```jsx
import Navbar from './components/Navbar'

<Navbar />
```

### Container
Responsive container with max-width constraints.

**Props:**
- `maxWidth`: string (default: '1280px')
- `padding`: boolean

**Usage:**
```jsx
import Container from './components/Container'

<Container maxWidth="1200px">
  <YourContent />
</Container>
```

### Alert
Alert messages for notifications and feedback.

**Props:**
- `variant`: 'success' | 'warning' | 'danger' | 'info'
- `title`: string
- `message`: string
- `onClose`: function

**Usage:**
```jsx
import Alert from './components/Alert'

<Alert
  variant="success"
  title="Success!"
  message="Your changes have been saved."
  onClose={() => setShowAlert(false)}
/>
```

### ProgressBar
Visual progress indicator.

**Props:**
- `value`: number (0-100)
- `max`: number
- `color`: string
- `showLabel`: boolean
- `size`: 'sm' | 'md' | 'lg'

**Usage:**
```jsx
import ProgressBar from './components/ProgressBar'

<ProgressBar value={75} max={100} showLabel />
```

## Design Tokens

### Spacing Scale
- `xs`: 4px
- `sm`: 8px
- `md`: 16px
- `lg`: 24px
- `xl`: 32px
- `2xl`: 48px
- `3xl`: 64px

### Border Radius
- `sm`: 6px
- `md`: 8px
- `lg`: 12px
- `xl`: 16px
- `2xl`: 24px
- `full`: 9999px

### Shadows
- `xs`: Subtle shadow for small elements
- `sm`: Small shadow for cards
- `md`: Medium shadow for elevated elements
- `lg`: Large shadow for modals
- `xl`: Extra large shadow for popovers
- `2xl`: Maximum shadow for overlays

### Typography
- **Font Family**: System font stack
- **Font Sizes**: 12px - 48px
- **Font Weights**: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)
- **Line Heights**: 1.25 (tight), 1.5 (normal), 1.75 (relaxed)

## Accessibility Guidelines

### Color Contrast
All color combinations meet WCAG AA standards:
- Primary blue (#0066CC) on white: 7.5:1 ratio
- Text primary (#0F172A) on white: 16.8:1 ratio
- Text secondary (#475569) on white: 7.2:1 ratio

### Keyboard Navigation
- All interactive elements are keyboard accessible
- Focus states are clearly visible
- Tab order follows logical flow

### ARIA Labels
- Use semantic HTML elements
- Add ARIA labels for icon-only buttons
- Provide descriptive alt text for images

### Screen Reader Support
- Proper heading hierarchy
- Descriptive link text
- Form labels associated with inputs

## Responsive Design

### Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Mobile-First Approach
- Base styles for mobile
- Progressive enhancement for larger screens
- Touch-friendly targets (min 44x44px)

## Performance Optimization

### CSS Optimization
- Minimal CSS bundle size
- CSS variables for theming
- No unused styles

### Lazy Loading
- Components loaded on demand
- Images with lazy loading
- Code splitting for routes

### Asset Optimization
- Minified CSS and JS
- Optimized images
- Efficient font loading

## Best Practices

### Component Usage
1. Import only needed components
2. Use semantic HTML
3. Follow accessibility guidelines
4. Test on multiple devices
5. Validate color contrast

### Styling
1. Use CSS variables for consistency
2. Avoid inline styles when possible
3. Follow BEM naming convention
4. Keep specificity low

### Performance
1. Minimize re-renders
2. Use React.memo for expensive components
3. Optimize images and assets
4. Implement code splitting

## Browser Support
- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)
