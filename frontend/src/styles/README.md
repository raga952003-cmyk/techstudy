# TechStudy Design System

## Overview
A clean, modern, and professional design system built with a white and blue color theme. This design system ensures consistency across all components and pages.

## Color Palette

### Primary Colors
- **Primary Blue**: `#2563eb` - Main brand color
- **Primary Light**: `#3b82f6` - Hover states, lighter accents
- **Primary Dark**: `#1e40af` - Active states, darker accents
- **Accent**: `#0ea5e9` - Secondary accent color

### Neutral Colors
- **White**: `#ffffff` - Primary background
- **Background**: `#f8fafc` - Page background
- **Surface**: `#ffffff` - Card backgrounds
- **Surface Hover**: `#f1f5f9` - Hover states

### Text Colors
- **Primary**: `#0f172a` - Headings, primary text
- **Secondary**: `#475569` - Body text
- **Tertiary**: `#94a3b8` - Muted text, placeholders

### Border Colors
- **Border**: `#e2e8f0` - Default borders
- **Border Light**: `#f1f5f9` - Subtle borders
- **Border Dark**: `#cbd5e1` - Emphasized borders

### Status Colors
- **Success**: `#10b981` - Success states
- **Warning**: `#f59e0b` - Warning states
- **Danger**: `#ef4444` - Error states
- **Info**: `#3b82f6` - Informational states

## Typography

### Font Family
- **Sans**: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`
- **Mono**: `ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace`

### Font Sizes
- **xs**: 12px
- **sm**: 14px
- **base**: 16px
- **lg**: 18px
- **xl**: 20px
- **2xl**: 24px
- **3xl**: 30px
- **4xl**: 36px
- **5xl**: 48px

### Font Weights
- **Normal**: 400
- **Medium**: 500
- **Semibold**: 600
- **Bold**: 700

## Spacing Scale
- **xs**: 4px
- **sm**: 8px
- **md**: 16px
- **lg**: 24px
- **xl**: 32px
- **2xl**: 48px
- **3xl**: 64px

## Border Radius
- **sm**: 6px
- **md**: 8px
- **lg**: 12px
- **xl**: 16px
- **2xl**: 24px
- **full**: 9999px (circular)

## Shadows
- **xs**: Subtle shadow for small elements
- **sm**: Small shadow for cards
- **md**: Medium shadow for elevated cards
- **lg**: Large shadow for modals
- **xl**: Extra large shadow for prominent elements
- **2xl**: Maximum shadow for floating elements

## Components

### Button
Variants: `primary`, `secondary`, `outline`, `success`, `danger`, `ghost`
Sizes: `sm`, `md`, `lg`

```jsx
<Button variant="primary" size="md">Click Me</Button>
```

### Input
Supports labels, icons, error states, and different sizes

```jsx
<Input 
  label="Email" 
  icon="📧" 
  placeholder="you@example.com"
  error="Invalid email"
/>
```

### Card
Customizable padding, shadow, and hover effects

```jsx
<Card shadow="md" padding="lg" hover>
  Content here
</Card>
```

### Badge
Status indicators with multiple variants

```jsx
<Badge variant="success">Active</Badge>
```

### Alert
Notification messages with variants

```jsx
<Alert variant="error" onClose={() => {}}>
  Error message
</Alert>
```

### ProgressBar
Visual progress indicators

```jsx
<ProgressBar value={75} max={100} variant="primary" showLabel />
```

### Navbar
Consistent navigation across pages

```jsx
<Navbar />
```

## Best Practices

### Accessibility
- All interactive elements have proper focus states
- Color contrast meets WCAG AA standards
- Semantic HTML elements used throughout
- ARIA labels where appropriate

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Breakpoints at 768px for mobile/desktop

### Performance
- CSS variables for theme values
- Minimal inline styles where possible
- Optimized animations using CSS transforms

### Consistency
- Use theme variables from `theme.js`
- Follow component prop patterns
- Maintain spacing scale
- Use consistent naming conventions

## Usage

Import the theme in your components:

```jsx
import { theme } from '../styles/theme'

// Access theme values
const primaryColor = theme.colors.primary
const mediumShadow = theme.shadows.md
```

Use CSS variables in inline styles:

```jsx
<div style={{ 
  color: 'var(--color-primary)',
  padding: 'var(--spacing-lg)',
  borderRadius: 'var(--radius-md)'
}}>
  Content
</div>
```
