# 🚀 Complete Deployment Guide - Backend + Frontend

## Part 1️⃣: Deploy Backend on Render (5 min)

### Step 1: Create Render Account
👉 **[render.com](https://render.com)** → Sign up with GitHub

### Step 2: Create New Web Service
1. Click **"New +"** → **"Web Service"**
2. Connect GitHub account (if first time)
3. Select repository: **`231FA04G02/Portfolio`**

### Step 3: Configure Web Service
```
Name:               portfolio-backend
Region:             Singapore (or closest to you)
Branch:             main
Root Directory:     backend
Runtime:            Node
Build Command:      npm install
Start Command:      npm start
Instance Type:      Free
```

### Step 4: Add Environment Variables
Click **"Add Environment Variable"** and add these **one by one**:

```bash
NODE_ENV=production

PORT=5000

MONGO_URI=mongodb+srv://singhayush5432_db_user:Ayush%409122@cluster0.akzwfte.mongodb.net/portfolio?retryWrites=true&w=majority

JWT_SECRET=ayush_portfolio_super_secret_key_2024_jwt_token

JWT_EXPIRES_IN=7d

ADMIN_EMAIL=admin@ayushsingh.dev

ADMIN_PASSWORD=Admin@12345

EMAIL_HOST=smtp.gmail.com

EMAIL_PORT=587

EMAIL_USER=your_gmail@gmail.com

EMAIL_PASS=your_gmail_app_password

EMAIL_FROM=Portfolio Contact <your_gmail@gmail.com>

EMAIL_TO=ayushsingh@email.com

CLIENT_URL=https://ayush-singh-portfolio.netlify.app
```

> **⚠️ Important:** 
> - Replace `your_gmail@gmail.com` with your actual Gmail
> - Replace `your_gmail_app_password` with Gmail App Password
> - `CLIENT_URL` will be updated after Netlify deploy

### Step 5: Deploy Backend
Click **"Create Web Service"** → Wait 3-5 minutes

You'll get a URL like:
```
https://portfolio-backend-xxxx.onrender.com
```

**Copy this URL!** You'll need it for frontend.

### Step 6: Seed the Database
After backend is deployed:
1. Go to your service dashboard on Render
2. Click **"Shell"** tab
3. Run command:
   ```bash
   npm run seed
   ```
4. You should see: `✅ Admin created` and `✅ Sample projects seeded`

### Step 7: Test Backend
Open in browser:
```
https://portfolio-backend-xxxx.onrender.com/api/health
```

Should return:
```json
{"success":true,"message":"Portfolio API is running."}
```

---

## Part 2️⃣: Deploy Frontend on Netlify (3 min)

### Step 1: Open Netlify Dashboard
👉 **[app.netlify.com/start](https://app.netlify.com/start)**

### Step 2: Import from GitHub
1. Click **"Import from Git"**
2. Choose **"GitHub"**
3. Search and select: **`231FA04G02/Portfolio`**

### Step 3: Configure Build Settings
```
Base directory:        frontend
Build command:         npm run build
Publish directory:     frontend/dist
Branch to deploy:      main
```

### Step 4: Add Environment Variable
Click **"Add environment variables"** → **"New variable"**:

```
Key:    VITE_API_URL
Value:  https://portfolio-backend-xxxx.onrender.com/api
```

> **Replace `xxxx`** with your actual Render backend URL from Part 1!

### Step 5: Deploy Frontend
Click **"Deploy site"** → Wait 2-3 minutes

You'll get a URL like:
```
https://random-name-123.netlify.app
```

### Step 6: Rename Site (Optional)
1. Go to **Site settings** → **"Change site name"**
2. Enter: `ayush-singh-portfolio`
3. New URL: `https://ayush-singh-portfolio.netlify.app`

---

## Part 3️⃣: Update Backend CORS (Important!)

### Step 1: Update CLIENT_URL on Render
1. Go back to Render dashboard
2. Click your backend service
3. Go to **"Environment"** tab
4. Edit `CLIENT_URL` variable:
   ```
   CLIENT_URL=https://ayush-singh-portfolio.netlify.app
   ```
   (Use your actual Netlify URL)
5. Click **"Save Changes"**

### Step 2: Redeploy Backend
Render will automatically redeploy. Wait 1-2 minutes.

---

## ✅ Verification Checklist

### Backend Tests:
- [ ] Health endpoint works: `https://your-backend.onrender.com/api/health`
- [ ] Projects API: `https://your-backend.onrender.com/api/projects`
- [ ] Skills API: `https://your-backend.onrender.com/api/skills`

### Frontend Tests:
- [ ] Site loads: `https://your-site.netlify.app`
- [ ] All sections visible (Hero, About, Skills, Projects, etc.)
- [ ] Dark mode toggle works
- [ ] Contact form submits (check for success message)
- [ ] Projects load from backend (not fallback data)
- [ ] Skills load from backend (not fallback data)

### Admin Panel Tests:
- [ ] Admin login: `https://your-site.netlify.app/admin/login`
- [ ] Login with: `admin@ayushsingh.dev` / `Admin@12345`
- [ ] Dashboard shows correct stats
- [ ] Can add/edit/delete projects
- [ ] Can add/edit/delete skills
- [ ] Can view contact messages

---

## 🎯 Final URLs

After deployment, you'll have:

| Service | URL |
|---------|-----|
| **Frontend (Live Site)** | `https://ayush-singh-portfolio.netlify.app` |
| **Backend API** | `https://portfolio-backend-xxxx.onrender.com` |
| **Admin Dashboard** | `https://ayush-singh-portfolio.netlify.app/admin` |
| **GitHub Repo** | `https://github.com/231FA04G02/Portfolio` |

---

## 🔄 Auto-Deploy Setup

Both platforms auto-deploy on `git push`:

```bash
git add .
git commit -m "Update content"
git push origin main
```

- **Netlify** redeploys frontend (~1 min)
- **Render** redeploys backend (~3 min)

---

## 📧 Gmail App Password Setup

If you haven't created Gmail App Password:

1. Go to: **[myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)**
2. Enable **2-Step Verification** first (if not enabled)
3. Create app password:
   - App: **Mail**
   - Device: **Windows Computer**
4. Copy the 16-digit password
5. Use this in `EMAIL_PASS` environment variable

---

## 🐛 Troubleshooting

### Backend 500 Error
- Check Render logs for errors
- Verify MongoDB URI is correct
- Ensure all env vars are set

### Frontend Shows Fallback Data
- Check `VITE_API_URL` is correct in Netlify
- Verify backend health endpoint responds
- Check browser console for CORS errors

### Contact Form Not Sending Email
- Verify Gmail App Password (not regular password)
- Check Render logs for Nodemailer errors
- Test email manually from Render Shell

### Admin Login Fails
- Verify you ran `npm run seed` on Render
- Check credentials match env vars
- Clear browser cache and try again

---

## 💰 Free Tier Limits

### Render Free Tier
- ✅ 750 hours/month (enough for 1 service 24/7)
- ⚠️ Spins down after 15min inactivity (first request takes 30s)
- ✅ Automatic deploys
- ✅ HTTPS included

### Netlify Free Tier
- ✅ Unlimited sites
- ✅ 100GB bandwidth/month
- ✅ Always fast (no cold starts)
- ✅ Custom domains included
- ✅ Automatic HTTPS

### MongoDB Atlas Free Tier
- ✅ 512MB storage
- ✅ Shared cluster
- ✅ Enough for personal portfolio

---

## 🎉 You're Done!

Share your portfolio:
- LinkedIn profile
- GitHub README
- Resume
- Twitter/X bio

**Live URLs ko mujhe bhejo — main README update karke final push karunga!** 🚀
