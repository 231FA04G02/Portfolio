# 🚀 Deployment Guide

## Pre-Deployment Checklist

- [ ] MongoDB Atlas cluster created with IP whitelist (0.0.0.0/0 for production)
- [ ] Gmail App Password generated
- [ ] GitHub repository created
- [ ] Code pushed to GitHub

---

## Step 1: Deploy Backend (Render.com)

### **1.1 Create Account**
Go to [render.com](https://render.com) and sign up with GitHub.

### **1.2 Create New Web Service**
1. Click **"New +"** → **"Web Service"**
2. Connect your GitHub repository
3. Select the repository: `portfolio`
4. Configure:
   - **Name:** `portfolio-backend`
   - **Region:** Singapore (or closest to you)
   - **Branch:** `main`
   - **Root Directory:** `backend`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free

### **1.3 Add Environment Variables**
In the Render dashboard, add these environment variables:

```
NODE_ENV=production
PORT=5000
MONGO_URI=mongodb+srv://your_user:your_pass@cluster.mongodb.net/portfolio?retryWrites=true&w=majority
JWT_SECRET=your_super_long_secret_key_here
JWT_EXPIRES_IN=7d
ADMIN_EMAIL=admin@ayushsingh.dev
ADMIN_PASSWORD=Admin@12345
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
EMAIL_FROM=Portfolio Contact <your_gmail@gmail.com>
EMAIL_TO=ayushsingh@email.com
CLIENT_URL=https://your-frontend-url.vercel.app
```

### **1.4 Deploy**
Click **"Create Web Service"**. Wait 3-5 minutes for the first deploy.

Your backend will be live at: `https://portfolio-backend-xxxx.onrender.com`

### **1.5 Seed Database**
After first deploy, go to **Shell** tab in Render and run:
```bash
npm run seed
```

---

## Step 2: Deploy Frontend (Vercel)

### **2.1 Install Vercel CLI** (Optional)
```bash
npm install -g vercel
```

### **2.2 Deploy via Vercel Dashboard**
1. Go to [vercel.com](https://vercel.com)
2. Click **"Add New"** → **"Project"**
3. Import your GitHub repository
4. Configure:
   - **Framework Preset:** Vite
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

### **2.3 Add Environment Variables**
In Vercel project settings → Environment Variables:

```
VITE_API_URL=https://portfolio-backend-xxxx.onrender.com/api
```

Replace `portfolio-backend-xxxx` with your actual Render backend URL.

### **2.4 Deploy**
Click **"Deploy"**. Wait 1-2 minutes.

Your frontend will be live at: `https://your-portfolio.vercel.app`

---

## Step 3: Update Backend CORS

After frontend is deployed, update the `CLIENT_URL` environment variable in Render:

```
CLIENT_URL=https://your-portfolio.vercel.app
```

Then click **"Manual Deploy"** → **"Deploy latest commit"** to restart the backend.

---

## Step 4: Test Everything

### **4.1 Test Frontend**
- Visit `https://your-portfolio.vercel.app`
- Check all sections load
- Test contact form
- Verify Skills and Projects load from backend

### **4.2 Test Backend**
- Visit `https://portfolio-backend-xxxx.onrender.com/api/health`
- Should return: `{"success":true,"message":"Portfolio API is running."}`

### **4.3 Test Admin Login**
- Go to `https://your-portfolio.vercel.app/admin/login`
- Login with credentials from `.env`
- Verify dashboard, projects, skills, messages all work

---

## Step 5: Custom Domain (Optional)

### **Frontend (Vercel)**
1. Go to Project Settings → Domains
2. Add your custom domain: `ayushsingh.dev`
3. Update DNS records as instructed by Vercel

### **Backend (Render)**
1. Go to Settings → Custom Domain
2. Add: `api.ayushsingh.dev`
3. Update DNS with CNAME record

Then update `VITE_API_URL` in Vercel to: `https://api.ayushsingh.dev/api`

---

## 🔧 Troubleshooting

### **Backend 500 errors**
- Check Render logs for errors
- Verify all environment variables are set correctly
- Ensure MongoDB Atlas IP whitelist includes `0.0.0.0/0`

### **Frontend shows fallback data**
- Verify backend is running (check health endpoint)
- Check CORS settings in backend
- Ensure `VITE_API_URL` points to correct backend URL

### **Contact form emails not sending**
- Verify Gmail App Password (not regular password)
- Check Render logs for Nodemailer errors
- Test email manually using Render Shell:
  ```bash
  node -e "require('./utils/sendEmail').sendEmail({to:'test@email.com',subject:'Test',html:'Test'})"
  ```

### **Admin login fails**
- Verify credentials match environment variables
- Check browser console for errors
- Confirm backend `/api/auth/login` returns token

---

## 📊 Monitoring

### **Render (Backend)**
- View logs: Dashboard → Logs
- Check metrics: Dashboard → Metrics
- Restart: Dashboard → Manual Deploy

### **Vercel (Frontend)**
- View deployments: Dashboard → Deployments
- Check analytics: Dashboard → Analytics
- Redeploy: Dashboard → Deployments → "Redeploy"

---

## 🔄 Continuous Deployment

Both Vercel and Render automatically deploy when you push to GitHub:

```bash
git add .
git commit -m "Update content"
git push origin main
```

- **Vercel** redeploys frontend automatically (~1 min)
- **Render** redeploys backend automatically (~3 min)

---

## 💰 Free Tier Limits

### **Render Free Tier**
- ✅ 750 hours/month (plenty for one service)
- ⚠️ Spins down after 15 minutes of inactivity (first request takes 30s)
- ❌ No custom domains on free tier
- Upgrade to paid: $7/month for always-on

### **Vercel Free Tier**
- ✅ Unlimited deployments
- ✅ 100GB bandwidth/month
- ✅ Custom domains included
- ✅ Always fast (no cold starts)

### **MongoDB Atlas Free Tier**
- ✅ 512MB storage
- ✅ Shared cluster
- ✅ Enough for personal portfolio

---

## 🎉 Success!

Your portfolio is now live at:
- **Frontend:** https://your-portfolio.vercel.app
- **Backend:** https://portfolio-backend-xxxx.onrender.com
- **Admin:** https://your-portfolio.vercel.app/admin/login

Share your portfolio link on LinkedIn, GitHub profile, and resume! 🚀
