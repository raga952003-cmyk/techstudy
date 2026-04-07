# TechStudy Tracker - Deployment Guide

This guide covers deploying the TechStudy Tracker application with separate frontend and backend deployments.

## Project Structure

```
techstudy/
├── frontend/          # React + Vite (Deploy to Vercel)
├── backend/           # FastAPI (Deploy to Render/Railway)
├── docs/              # Documentation
└── deployment configs # vercel.json, render.yaml, Procfile
```

## Prerequisites

- GitHub account
- Vercel account (for frontend)
- Render.com or Railway.app account (for backend)

---

## Part 1: Deploy Frontend to Vercel

### Option A: Automatic Deployment (Recommended)

1. **Go to Vercel Dashboard**
   - Visit: https://vercel.com/dashboard
   - Click "Add New Project"

2. **Import Repository**
   - Select your GitHub repository: `raga952003-cmyk/techstudy`
   - Click "Import"

3. **Configure Project**
   - Framework Preset: **Vite**
   - Root Directory: Leave as is (vercel.json handles this)
   - Build Command: `cd frontend && npm install && npm run build`
   - Output Directory: `frontend/dist`

4. **Environment Variables** (Add these in Vercel dashboard)
   ```
   VITE_API_URL=https://your-backend-url.onrender.com
   ```
   (You'll update this after deploying the backend)

5. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Your frontend will be live at: `https://techstudy-xxx.vercel.app`

### Option B: Vercel CLI

```bash
cd frontend
npm install -g vercel
vercel login
vercel --prod
```

---

## Part 2: Deploy Backend to Render

### Step 1: Prepare Repository

Your backend is already configured with `render.yaml` and `Procfile`.

### Step 2: Deploy to Render

1. **Go to Render Dashboard**
   - Visit: https://render.com/
   - Click "New +" → "Web Service"

2. **Connect Repository**
   - Connect your GitHub account
   - Select repository: `raga952003-cmyk/techstudy`
   - Click "Connect"

3. **Configure Service**
   - **Name**: `techstudy-backend`
   - **Region**: Oregon (US West) or closest to you
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Runtime**: Python 3
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

4. **Environment Variables** (Add in Render dashboard)
   ```
   DATABASE_URL=sqlite:///./techstudy.db
   SECRET_KEY=your-secret-key-change-this-in-production
   ALGORITHM=HS256
   ACCESS_TOKEN_EXPIRE_MINUTES=30
   OPENAI_API_KEY=your-openai-key (optional)
   MISTRAL_API_KEY=your-mistral-key (optional)
   ENABLE_EMAIL_NOTIFICATIONS=false
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait 5-10 minutes for first deployment
   - Your backend will be live at: `https://techstudy-backend-xxx.onrender.com`

### Step 3: Initialize Database

After first deployment, run the database initialization:

1. Go to Render dashboard → Your service → Shell
2. Run:
   ```bash
   python init_db.py
   python migrate_add_reset_token.py
   ```

---

## Part 3: Connect Frontend to Backend

### Update Frontend Environment Variable

1. **Go to Vercel Dashboard**
   - Select your project
   - Go to Settings → Environment Variables

2. **Update VITE_API_URL**
   ```
   VITE_API_URL=https://techstudy-backend-xxx.onrender.com
   ```
   (Replace with your actual Render backend URL)

3. **Redeploy Frontend**
   - Go to Deployments tab
   - Click "..." on latest deployment
   - Click "Redeploy"

---

## Alternative: Deploy Backend to Railway

### Step 1: Deploy to Railway

1. **Go to Railway Dashboard**
   - Visit: https://railway.app/
   - Click "New Project" → "Deploy from GitHub repo"

2. **Select Repository**
   - Choose: `raga952003-cmyk/techstudy`
   - Railway will auto-detect Python

3. **Configure**
   - **Root Directory**: `backend`
   - **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

4. **Environment Variables**
   Same as Render (see above)

5. **Deploy**
   - Railway will automatically deploy
   - Get your URL from the deployment

---

## Part 4: Configure Email Notifications (Optional)

If you want email notifications for task completion and reminders:

### Backend Environment Variables

Add these to your backend deployment (Render/Railway):

```
ENABLE_EMAIL_NOTIFICATIONS=true
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your-email@gmail.com
SMTP_PASSWORD=your-gmail-app-password
SMTP_FROM_EMAIL=your-email@gmail.com
DAILY_REMINDER_TIME=09:00
```

### Gmail App Password Setup

1. Go to Google Account → Security
2. Enable 2-Step Verification
3. Go to App Passwords
4. Generate password for "Mail"
5. Use that password in `SMTP_PASSWORD`

---

## Part 5: Verify Deployment

### Test Frontend
1. Visit your Vercel URL
2. Try registering a new account
3. Create a learning path
4. Check if all features work

### Test Backend
1. Visit: `https://your-backend-url.onrender.com/health`
2. Should return: `{"status":"healthy"}`
3. Visit: `https://your-backend-url.onrender.com/api/docs`
4. Should show Swagger API documentation

### Test Integration
1. Register on frontend
2. Login
3. Create a learning path
4. Mark a task complete
5. Check if data persists

---

## Troubleshooting

### Frontend Issues

**Build Fails**
- Check build logs in Vercel
- Verify `package.json` has all dependencies
- Check Node version compatibility

**API Calls Fail**
- Verify `VITE_API_URL` is set correctly
- Check CORS settings in backend
- Verify backend is running

### Backend Issues

**Deployment Fails**
- Check Python version (should be 3.9+)
- Verify all dependencies in `requirements.txt`
- Check build logs

**Database Errors**
- Run `init_db.py` in Render shell
- Check DATABASE_URL is set correctly
- For production, consider PostgreSQL instead of SQLite

**CORS Errors**
- Verify frontend URL is in CORS_ORIGINS
- Check backend logs for CORS errors

---

## Production Checklist

Before going live:

- [ ] Change SECRET_KEY to a strong random value
- [ ] Set up proper database (PostgreSQL recommended)
- [ ] Configure email notifications
- [ ] Set up monitoring (Render/Railway dashboards)
- [ ] Add custom domain (optional)
- [ ] Enable HTTPS (automatic on Vercel/Render)
- [ ] Set up error tracking (Sentry, etc.)
- [ ] Configure backups for database
- [ ] Review and update CORS settings
- [ ] Test all features in production

---

## Monitoring

### Vercel
- Dashboard: https://vercel.com/dashboard
- View deployments, analytics, logs

### Render
- Dashboard: https://dashboard.render.com/
- View logs, metrics, shell access

### Railway
- Dashboard: https://railway.app/dashboard
- View deployments, logs, metrics

---

## Updating Your Application

### Update Frontend
```bash
git add .
git commit -m "Update frontend"
git push
```
Vercel will auto-deploy.

### Update Backend
```bash
git add .
git commit -m "Update backend"
git push
```
Render/Railway will auto-deploy.

---

## Cost Estimates

### Free Tier Limits

**Vercel (Frontend)**
- ✅ Unlimited deployments
- ✅ 100 GB bandwidth/month
- ✅ Automatic HTTPS
- ✅ Custom domains

**Render (Backend)**
- ✅ 750 hours/month (enough for 1 service)
- ⚠️ Spins down after 15 min inactivity
- ⚠️ Cold starts (10-30 seconds)
- ✅ 100 GB bandwidth/month

**Railway (Backend)**
- ✅ $5 free credit/month
- ⚠️ Pay as you go after credit
- ✅ No cold starts
- ✅ Better performance

---

## Support

For issues:
1. Check deployment logs
2. Review this guide
3. Check GitHub Issues
4. Contact platform support (Vercel/Render/Railway)

---

## Summary

Your TechStudy Tracker is now deployed!

- **Frontend**: https://techstudy-xxx.vercel.app
- **Backend**: https://techstudy-backend-xxx.onrender.com
- **API Docs**: https://techstudy-backend-xxx.onrender.com/api/docs

Enjoy your deployed application! 🚀
