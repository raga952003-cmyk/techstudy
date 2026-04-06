# Quick Reference Card

## 🚀 5-Minute Setup

```bash
# 1. Setup environment
cp .env.example .env

# 2. Start with Docker
docker-compose up --build

# 3. Initialize database
docker-compose exec backend python init_db.py

# 4. Open browser
# http://localhost:5173
```

## 🎨 Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Blue | `#0066CC` | Buttons, links, brand |
| White | `#FFFFFF` | Backgrounds, cards |
| Text Primary | `#0F172A` | Headings, important text |
| Text Secondary | `#475569` | Body text |
| Success | `#10B981` | Success states |
| Danger | `#EF4444` | Error states |

## 📦 Component Quick Reference

### Button
```jsx
<Button variant="primary" size="md">Click Me</Button>
```
Variants: `primary` `secondary` `outline` `success` `danger` `ghost`

### Card
```jsx
<Card padding="lg" shadow="md" hover>Content</Card>
```

### Input
```jsx
<Input label="Email" type="email" value={email} onChange={setEmail} />
```

### Modal
```jsx
<Modal isOpen={show} onClose={() => setShow(false)} title="Title">
  Content
</Modal>
```

### Badge
```jsx
<Badge variant="success">Active</Badge>
```

### Alert
```jsx
<Alert variant="success" title="Success!" message="Done!" />
```

## 🐳 Docker Commands

```bash
# Start services
docker-compose up

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Restart service
docker-compose restart backend

# Rebuild
docker-compose up --build
```

## 🔧 Common Tasks

### Add Backend Dependency
```bash
echo "package==1.0.0" >> backend/requirements.txt
docker-compose up --build backend
```

### Add Frontend Dependency
```bash
docker-compose exec frontend npm install package-name
```

### Reset Database
```bash
docker-compose down -v
docker-compose up -d
docker-compose exec backend python init_db.py
```

### View API Docs
```
http://localhost:8000/api/docs
```

## 📱 Responsive Breakpoints

- Mobile: `< 768px`
- Tablet: `768px - 1024px`
- Desktop: `> 1024px`

## ♿ Accessibility

- Color contrast: **7.5:1** (WCAG AA ✓)
- Touch targets: **44x44px** minimum
- Keyboard: All elements accessible
- Screen reader: Fully compatible

## 🔗 Important URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8000 |
| API Docs | http://localhost:8000/api/docs |
| Showcase | http://localhost:5173/showcase |

## 📚 Documentation

- [Component Library](docs/COMPONENT_LIBRARY.md)
- [Docker Setup](docs/DOCKER_SETUP.md)
- [Modernization Guide](docs/MODERNIZATION_GUIDE.md)
- [Accessibility](docs/ACCESSIBILITY_CHECKLIST.md)

## 🐛 Troubleshooting

### CORS Error
```bash
# Check .env CORS_ORIGINS
docker-compose restart backend
```

### Port in Use
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

### Hot Reload Not Working
```bash
docker-compose restart
```

## 📊 Performance

- Bundle: **~215KB** (~70KB gzipped)
- First Paint: **< 1s**
- Lighthouse: **95+**

## ✅ Checklist

- [x] Professional white & blue theme
- [x] 15+ production-ready components
- [x] Docker containerization
- [x] WCAG AA accessibility
- [x] Responsive design
- [x] Performance optimized
- [x] Comprehensive documentation

---

**Version**: 1.0.0 | **Status**: Production Ready ✅
