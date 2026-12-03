# ⚡ Quick Start Guide

## Prerequisites
- **Node.js** v18+ installed
- **MongoDB Atlas** account (free tier works)
- **Gmail App Password** (for email notifications)

---

## 🚀 Setup in 5 Minutes

### **1. Clone & Install**
```bash
git clone https://github.com/ayushsingh/portfolio.git
cd portfolio
npm run install:all
```

### **2. Configure Backend**
Create `backend/.env`:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/portfolio
JWT_SECRET=your_long_random_secret_here
JWT_EXPIRES_IN=7d
ADMIN_EMAIL=admin@ayushsingh.dev
ADMIN_PASSWORD=Admin@12345
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
EMAIL_FROM=Portfolio <your_gmail@gmail.com>
EMAIL_TO=ayushsingh@email.com
CLIENT_URL=http://localhost:5173
```

### **3. Configure Frontend**
Create `frontend/.env`:
```env
VITE_API_URL=/api
```

### **4. Seed Database**
```bash
npm run seed
```

### **5. Run Both Servers**

**Terminal 1 (Backend):**
```bash
npm run backend
```

**Terminal 2 (Frontend):**
```bash
npm run frontend
```

---

## ✅ Verify

- **Frontend:** http://localhost:5173
- **Backend Health:** http://localhost:5000/api/health
- **Admin Login:** http://localhost:5173/admin/login
  - Email: `admin@ayushsingh.dev`
  - Password: `Admin@12345`

---

## 🔧 Common Issues

**MongoDB connection error?**
- Check your `MONGO_URI` in `backend/.env`
- Whitelist your IP in MongoDB Atlas (or allow `0.0.0.0/0` for testing)

**Backend not starting?**
- Ensure port 5000 is not in use
- Run `npm install` inside `backend/` directory

**Frontend blank screen?**
- Check browser console for errors
- Verify backend is running on port 5000
- Clear browser cache and reload

---

## 📚 Next Steps

- Read [README.md](./README.md) for full documentation
- Customize content via Admin Dashboard
- Update personal info in frontend sections
- Deploy to Vercel (frontend) + Render (backend)

---

**Need help?** Open an issue on GitHub or email ayushsingh@email.com
