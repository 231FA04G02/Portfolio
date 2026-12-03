# 📤 Push to GitHub

Your code is ready and committed. Now push to GitHub:

## Option 1: Using GitHub Desktop (Easiest)

1. Download **GitHub Desktop**: https://desktop.github.com
2. Sign in with your GitHub account
3. Click **"Add an Existing Repository"**
4. Select: `C:\Users\ASUS\OneDrive\Desktop\ayush folder\project\portfolio`
5. Click **"Publish repository"**
   - Uncheck "Keep this code private" (or keep it checked if you want)
6. Done! Your code is on GitHub

---

## Option 2: Using Personal Access Token (PAT)

### **Step 1: Create GitHub PAT**
1. Go to: https://github.com/settings/tokens
2. Click **"Generate new token (classic)"**
3. Name: `Portfolio Deployment`
4. Expiration: `90 days`
5. Select scopes: **`repo`** (full control)
6. Click **"Generate token"**
7. **Copy the token** (you won't see it again!)

### **Step 2: Push to GitHub**
Open PowerShell in `C:\Users\ASUS\OneDrive\Desktop\ayush folder\project\portfolio`:

```powershell
# Remove old remote
git remote remove origin

# Add new remote with token
git remote add origin https://<YOUR_TOKEN>@github.com/AyushSinghSE/portfolio.git

# Push
git push -u origin main
```

Replace `<YOUR_TOKEN>` with the token you copied.

---

## Option 3: Using SSH Key (Advanced)

### **Step 1: Generate SSH Key**
```powershell
ssh-keygen -t ed25519 -C "ayushsingh@email.com"
```
Press Enter 3 times (default location, no passphrase).

### **Step 2: Add SSH Key to GitHub**
```powershell
# Copy SSH public key to clipboard
cat ~/.ssh/id_ed25519.pub | clip
```

1. Go to: https://github.com/settings/keys
2. Click **"New SSH key"**
3. Title: `Portfolio Laptop`
4. Paste the key (from clipboard)
5. Click **"Add SSH key"**

### **Step 3: Push to GitHub**
```powershell
git remote remove origin
git remote add origin git@github.com:AyushSinghSE/portfolio.git
git push -u origin main
```

---

## ✅ After Pushing

Once pushed, your repository will be at:
**https://github.com/AyushSinghSE/portfolio**

Then follow **DEPLOYMENT.md** to deploy to Vercel + Render.

---

## 🚨 Repository Not Created Yet?

If `https://github.com/AyushSinghSE/portfolio` doesn't exist:

1. Go to: https://github.com/new
2. Repository name: `portfolio`
3. Description: `Personal Portfolio Website - MERN Stack`
4. Leave as **Public**
5. **Don't** initialize with README (we already have one)
6. Click **"Create repository"**
7. Use the commands from GitHub's setup page

Or use GitHub Desktop — it will create the repo automatically!
