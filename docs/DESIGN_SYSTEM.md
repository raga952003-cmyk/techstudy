# TechStudy Design System Documentation

## Overview
This document outlines the complete design system for the TechStudy application, including color schemes, typography, components, and best practices.

## Design Philosophy
- **Clean & Modern**: Minimalist design with focus on content
- **Professional**: Suitable for enterprise and professional use
- **Accessible**: WCAG AA compliant with proper contrast ratios
- **Consistent**: Unified visual language across all pages
- **Responsive**: Mobile-first approach with fluid layouts

## Color System

### Primary Palette (Blue)
```
Primary:        #2563eb  (Blue-600)
Primary Light:  #3b82f6  (Blue-500)
Primary Dark:   #1e40af  (Blue-700)
Accent:         #0ea5e9  (Sky-500)
```

### Neutral Palette (White & Gray)
```
White:          #ffffff
Background:     #f8fafc  (Slate-50)
Surface:        #ffffff
Surface Hover:  #f1f5f9  (Slate-100)
```

### Text Colors
```
Primary:        #0f172a  (Slate-900)
Secondary:      #475569  (Slate-600)
Tertiary:       #94a3b8  (Slate-400)
```

### Status Colors
```
Success:        #10b981  (Green-500)
Warning:        #f59e0b  (Amber-500)
Danger:         #ef4444  (Red-500)
Info:           #3b82f6  (Blue-500)
```

## Typography

### Font Stack
```css
Primary: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif
Monospace: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace
```

### Type Scale
```
h1: 36px / 2.25rem - Page titles
h2: 30px / 1.875rem - Section headers
h3: 24px / 1.5rem - Subsection headers
h4: 20px / 1.25rem - Card titles
Body: 16px / 1rem - Default text
Small: 14px / 0.875rem - Secondary text
Tiny: 12px / 0.75rem - Captions
```

### Font Weights
```
Normal: 400
Medium: 500
Semibold: 600
Bold: 700
```

## Spacing System
Based on 4px grid:
```
xs:  4px
sm:  8px
md:  16px
lg:  24px
xl:  32px
2xl: 48px
3xl: 64px
```

## Component Library

### 1. Button
**Variants**: primary, secondary, outline, success, danger, ghost
**Sizes**: sm, md, lg

```jsx
// Primary button
<Button variant="primary" size="md">
  Click Me
</Button>

// With icon
<Button variant="primary" icon="🚀" iconPosition="left">
  Launch
</Button>

// Full width
<Button variant="primary" fullWidth>
  Submit
</Button>
```

### 2. Input
**Features**: Labels, icons, error states, validation

```jsx
<Input
  label="Email Address"
  type="email"
  placeholder="you@example.com"
  icon="📧"
  error="Invalid email format"
  required
/>
```

### 3. Card
**Props**: padding, shadow, hover, border

```jsx
<Card shadow="md" padding="lg" hover border>
  <h3>Card Title</h3>
  <p>Card content goes here</p>
</Card>
```

### 4. Alert
**Variants**: success, error, warning, info

```jsx
<Alert variant="success" onClose={() => {}}>
  Operation completed successfully!
</Alert>
```

### 5. Badge
**Variants**: primary, success, warning, danger, info, neutral

```jsx
<Badge variant="primary" size="md">
  New
</Badge>
```

### 6. ProgressBar
**Features**: Labels, variants, sizes

```jsx
<ProgressBar
  value={75}
  max={100}
  variant="primary"
  showLabel
  label="Progress"
/>
```

### 7. Navbar
**Features**: User info, navigation, logout

```jsx
<Navbar />
```

### 8. Container
**Features**: Max-width, padding control

```jsx
<Container maxWidth="1280px">
  Content here
</Container>
```

### 9. LoadingSpinner
**Features**: Multiple sizes and colors

```jsx
<LoadingSpinner size="md" color="primary" message="Loading..." />
```

## Layout Patterns

### Page Structure
```jsx
<div style={{ minHeight: '100vh', background: '#f8fafc' }}>
  <Navbar />
  
  {/* Hero Section */}
  <div style={{ background: 'linear-gradient(135deg, #2563eb 0%, #0ea5e9 100%)' }}>
    <Container>
      <h1>Page Title</h1>
    </Container>
  </div>
  
  {/* Content */}
  <Container>
    <Card>
      {/* Content */}
    </Card>
  </Container>
</div>
```

### Grid Layouts
```jsx
// Responsive grid
<div style={{
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
  gap: '24px'
}}>
  {items.map(item => <Card key={item.id}>{item.content}</Card>)}
</div>
```

## Shadows
```css
xs:  0 1px 2px 0 rgba(0, 0, 0, 0.05)
sm:  0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)
md:  0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)
lg:  0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)
xl:  0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)
2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25)
```

## Border Radius
```css
sm:   6px
md:   8px
lg:   12px
xl:   16px
2xl:  24px
full: 9999px
```

## Transitions
```css
fast: 150ms cubic-bezier(0.4, 0, 0.2, 1)
base: 200ms cubic-bezier(0.4, 0, 0.2, 1)
slow: 300ms cubic-bezier(0.4, 0, 0.2, 1)
```

## Accessibility Guidelines

### Color Contrast
- All text meets WCAG AA standards (4.5:1 for normal text, 3:1 for large text)
- Interactive elements have clear focus states
- Status colors are not the only indicator (icons/text included)

### Keyboard Navigation
- All interactive elements are keyboard accessible
- Focus indicators are visible
- Tab order is logical

### Screen Readers
- Semantic HTML elements used
- ARIA labels where appropriate
- Alt text for images
- Proper heading hierarchy

## Responsive Breakpoints
```css
Mobile:  < 768px
Tablet:  768px - 1024px
Desktop: > 1024px
```

### Mobile Considerations
- Touch targets minimum 44x44px
- Readable font sizes (minimum 16px)
- Adequate spacing between interactive elements
- Simplified navigation

## Best Practices

### Do's
✓ Use theme variables for consistency
✓ Follow the spacing scale
✓ Maintain proper contrast ratios
✓ Use semantic HTML
✓ Test on multiple devices
✓ Optimize images and assets
✓ Use loading states
✓ Provide error feedback

### Don'ts
✗ Don't use arbitrary colors
✗ Don't skip heading levels
✗ Don't rely on color alone for information
✗ Don't use tiny font sizes
✗ Don't forget hover/focus states
✗ Don't ignore mobile users
✗ Don't block user interactions unnecessarily

## Performance Optimization

### CSS
- Use CSS variables for theme values
- Minimize inline styles
- Use CSS transforms for animations
- Avoid layout thrashing

### JavaScript
- Lazy load components when possible
- Debounce expensive operations
- Use React.memo for expensive renders
- Optimize bundle size

### Images
- Use appropriate formats (WebP, SVG)
- Compress images
- Use responsive images
- Lazy load off-screen images

## Future Enhancements
- Dark mode support
- Additional component variants
- Animation library
- Icon system
- Form validation library
- Toast notifications
- Modal system
- Dropdown menus
- Tabs component
- Accordion component
