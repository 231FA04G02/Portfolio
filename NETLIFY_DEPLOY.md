# 🚀 Netlify Deploy Instructions

## ✅ You're logged in to Netlify CLI!

Ab sirf **1 click** se deploy ho jayega GitHub se:

---

## Method 1: Netlify Dashboard (Easiest - Recommended)

### Step 1: Open Netlify
👉 **[app.netlify.com/start](https://app.netlify.com/start)**

### Step 2: Import from Git
1. Click **"Import from Git"**
2. Choose **GitHub**
3. Select: **`231FA04G02/Portfolio`**

### Step 3: Configure Build
```
Base directory:        frontend
Build command:         npm run build  
Publish directory:     frontend/dist
Branch to deploy:      main
```

### Step 4: Deploy
Click **"Deploy site"** → Wait 2-3 minutes

Your site will be live at:
```
https://[random-name].netlify.app
```

You can rename it to:
```
https://ayush-singh-portfolio.netlify.app
```

---

## Method 2: CLI with Manual Site Creation

Since interactive prompts are blocking, do this:

### Step 1: Create Site on Dashboard
1. Go to [app.netlify.com/sites](https://app.netlify.com/sites)
2. Click **"Add new site"** → **"Import an existing project"**
3. Connect GitHub → Select `231FA04G02/Portfolio`
4. Set build settings (same as above)
5. Note the **Site ID** (it will show in URL: `app.netlify.com/sites/[SITE_ID]`)

### Step 2: Link & Deploy via CLI
```powershell
cd "C:\Users\ASUS\OneDrive\Desktop\ayush folder\project\portfolio\frontend"
netlify link --id YOUR_SITE_ID
netlify deploy --prod --dir dist
```

---

## Method 3: Drop Deploy (Quickest Test)

1. Open: **[app.netlify.com/drop](https://app.netlify.com/drop)**
2. Drag folder: `C:\Users\ASUS\OneDrive\Desktop\ayush folder\project\portfolio\frontend\dist`
3. Drop → Instant live URL!

(This creates a one-time deploy, not connected to GitHub)

---

## ⚙️ Environment Variables (Add After Deploy)

Go to Site Settings → Environment Variables → Add:

```
VITE_API_URL = https://your-backend-url.onrender.com/api
```

*(Update this after backend is deployed)*

---

## 🔄 Auto-Deploy Setup

Once site is created via GitHub import:
- Every `git push` to `main` → Netlify auto-deploys
- Pull requests → Preview deployments
- Rollback available from Netlify dashboard

---

## 🎯 Recommended: Use Method 1 (GitHub Import)

It's the most reliable and gives you:
✅ Auto-deploy on every push
✅ Preview deployments
✅ Easy rollbacks
✅ Build logs & analytics

**Browser open karke 3 minute mein ho jayega!** 🚀

---

## Already Deployed?

Paste your Netlify URL here and I'll:
- Update README with live link
- Configure backend CORS
- Test the deployment
- Push final changes to GitHub
