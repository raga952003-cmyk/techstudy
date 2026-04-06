# Design System Quick Reference

## Colors

### Primary
```css
--color-primary: #2563eb
--color-primary-light: #3b82f6
--color-primary-dark: #1e40af
--color-accent: #0ea5e9
```

### Neutrals
```css
--color-white: #ffffff
--color-background: #f8fafc
--color-text-primary: #0f172a
--color-text-secondary: #475569
--color-border: #e2e8f0
```

### Status
```css
--color-success: #10b981
--color-warning: #f59e0b
--color-danger: #ef4444
--color-info: #3b82f6
```

## Spacing
```css
--spacing-xs: 4px
--spacing-sm: 8px
--spacing-md: 16px
--spacing-lg: 24px
--spacing-xl: 32px
--spacing-2xl: 48px
```

## Typography
```css
/* Sizes */
font-size: 12px  /* xs */
font-size: 14px  /* sm */
font-size: 16px  /* base */
font-size: 18px  /* lg */
font-size: 20px  /* xl */
font-size: 24px  /* 2xl */
font-size: 36px  /* 4xl */

/* Weights */
font-weight: 400  /* normal */
font-weight: 500  /* medium */
font-weight: 600  /* semibold */
font-weight: 700  /* bold */
```

## Border Radius
```css
--radius-sm: 6px
--radius-md: 8px
--radius-lg: 12px
--radius-xl: 16px
--radius-full: 9999px
```

## Shadows
```css
--shadow-sm: 0 1px 3px 0 rgba(0, 0, 0, 0.1)
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1)
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1)
```

## Components

### Button
```jsx
<Button variant="primary" size="md">Text</Button>
// variants: primary, secondary, outline, success, danger, ghost
// sizes: sm, md, lg
```

### Input
```jsx
<Input label="Label" icon="📧" placeholder="Text" />
```

### Card
```jsx
<Card shadow="md" padding="lg" hover>Content</Card>
```

### Alert
```jsx
<Alert variant="success">Message</Alert>
// variants: success, error, warning, info
```

### Badge
```jsx
<Badge variant="primary">Text</Badge>
```

### ProgressBar
```jsx
<ProgressBar value={75} max={100} showLabel />
```

## Common Patterns

### Page Layout
```jsx
<div style={{ minHeight: '100vh', background: '#f8fafc' }}>
  <Navbar />
  <Container>
    <Card>Content</Card>
  </Container>
</div>
```

### Hero Section
```jsx
<div style={{
  background: 'linear-gradient(135deg, #2563eb 0%, #0ea5e9 100%)',
  padding: '48px 0'
}}>
  <Container>
    <h1 style={{ color: '#ffffff' }}>Title</h1>
  </Container>
</div>
```

### Grid Layout
```jsx
<div style={{
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
  gap: '24px'
}}>
  {items.map(item => <Card key={item.id}>{item}</Card>)}
</div>
```

### Form
```jsx
<form onSubmit={handleSubmit}>
  <Input label="Email" type="email" required />
  <Input label="Password" type="password" required />
  <Button type="submit" fullWidth>Submit</Button>
</form>
```

## Responsive
```css
/* Mobile */
@media (max-width: 768px) {
  /* Single column, stacked layout */
}

/* Desktop */
@media (min-width: 769px) {
  /* Multi-column, side-by-side */
}
```

## Accessibility
- Use semantic HTML
- Add ARIA labels
- Ensure 4.5:1 contrast
- Support keyboard navigation
- Provide focus indicators
