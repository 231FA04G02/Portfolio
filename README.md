# Ayush Singh – Personal Portfolio Website

A modern, fully responsive **MERN Stack** personal portfolio website with an admin dashboard for content management.

![Portfolio Preview](https://via.placeholder.com/1200x600?text=Portfolio+Preview)

---

## 🚀 Features

### **Frontend** (React + Vite + Tailwind CSS)
- ✨ **Dark-themed** modern UI with **purple-blue gradient** accents
- 🎨 **Glassmorphism** design pattern with smooth **Framer Motion** animations
- 📱 **Fully responsive** — mobile, tablet, desktop
- 🌓 **Dark/light mode toggle**
- ⚡ **Lazy-loaded routes** and code-splitting for optimal performance
- 🔄 **Smooth scroll** navigation and **scroll-spy** active states

**Sections:**
- **Hero:** Animated typing effect, profile image placeholder, social links, CTA buttons
- **About:** Bio, stats, 4 info cards (education, expertise, problem-solving, career goals)
- **Skills:** Filterable skill grid with animated progress bars (5 categories)
- **Projects:** Animated project cards with expand/collapse, tech tags, GitHub/live links
- **Education:** Timeline with CGPA circular meter and quick facts
- **Achievements:** 6+ achievements with gradient icons and stats banner
- **Contact:** Validated contact form with rate limiting, email notification

### **Backend** (Node.js + Express + MongoDB)
- 🔒 **JWT authentication** for secure admin access
- 🛡️ **Bcrypt password hashing** for admin accounts
- 📧 **Nodemailer integration** — sends email notifications on contact form submissions
- 🚦 **Rate limiting** on public endpoints
- ✅ **Express-validator** for input validation
- 🔐 **Helmet** for secure HTTP headers
- 🌐 **CORS** enabled with configurable origins

**Admin Dashboard:**
- Secure login with JWT
- Overview with stats (projects, skills, messages, unread)
- **Projects CRUD:** Add, edit, delete projects
- **Skills CRUD:** Add, edit, delete skills with color picker and level slider
- **Messages:** View, mark read, delete contact submissions

---

## 🛠 Tech Stack

| Layer       | Technologies |
|-------------|-------------|
| **Frontend** | React 18, Vite 5, Tailwind CSS 3, Framer Motion, React Router 6, React Icons, Axios |
| **Backend**  | Node.js, Express 4, MongoDB (Mongoose 8), JWT, Bcrypt, Nodemailer |
| **Dev Tools**| ESLint, Nodemon, Morgan (logging), Helmet, CORS, Express Rate Limit |

---

## 📂 Project Structure

```
portfolio/
├── frontend/                 # React (Vite) frontend
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── assets/
│   │   ├── components/       # Navbar, Footer, ProtectedRoute, Admin components
│   │   ├── context/          # ThemeContext, AuthContext
│   │   ├── hooks/            # useScrollSpy, useLocalStorage
│   │   ├── pages/            # Home, AdminLogin, AdminDashboard, etc.
│   │   ├── sections/         # Hero, About, Skills, Projects, Education, etc.
│   │   ├── services/         # api.js (Axios + interceptors)
│   │   ├── utils/            # helpers.js (email validation, etc.)
│   │   ├── App.jsx           # Routes + AuthProvider
│   │   ├── main.jsx          # Entry point
│   │   └── index.css         # Global styles + Tailwind directives
│   ├── .env                  # Environment variables
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── backend/                  # Node.js + Express backend
    ├── config/
    │   └── db.js             # MongoDB connection
    ├── controllers/          # authController, projectController, etc.
    ├── middleware/           # auth, errorHandler, validate
    ├── models/               # User, Project, Skill, Contact (Mongoose schemas)
    ├── routes/               # auth, projects, skills, contact
    ├── utils/                # sendEmail, generateToken, seed.js
    ├── .env                  # Backend environment variables
    ├── package.json
    └── server.js             # Express app + middleware setup
```

---

## ⚙️ Installation & Setup

### **Prerequisites**
- **Node.js** v18+ and **npm**
- **MongoDB Atlas** account (or local MongoDB)
- **Gmail App Password** (for Nodemailer) or another SMTP service

---

### **1. Clone the Repository**

```bash
git clone https://github.com/ayushsingh/portfolio.git
cd portfolio
```

---

### **2. Backend Setup**

#### **Install Dependencies**
```bash
cd backend
npm install
```

#### **Configure Environment Variables**
Create a `.env` file in the `backend/` directory:

```env
PORT=5000
NODE_ENV=development

# MongoDB Atlas connection string
MONGO_URI=mongodb+srv://your_user:your_password@cluster0.mongodb.net/portfolio?retryWrites=true&w=majority

# JWT Secret (generate with: node -e "console.log(require('crypto').randomBytes(64).toString('hex'))")
JWT_SECRET=your_super_secret_jwt_key_at_least_64_characters_long
JWT_EXPIRES_IN=7d

# Admin credentials (used by seed script)
ADMIN_EMAIL=admin@ayushsingh.dev
ADMIN_PASSWORD=Admin@12345

# Gmail SMTP (use an App Password, not your Gmail password)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
EMAIL_FROM=Portfolio Contact <your_gmail@gmail.com>
EMAIL_TO=ayushsingh@email.com

# Frontend URL (for CORS)
CLIENT_URL=http://localhost:5173
```

#### **Seed the Database**
Run the seed script to create the admin user and populate sample projects/skills:

```bash
npm run seed
```

**Expected output:**
```
✅ Admin created: admin@ayushsingh.dev
✅ Sample projects seeded.
✅ Sample skills seeded.
Done. Disconnected.
```

#### **Start the Backend Server**
```bash
npm run dev
```

The server should start on **http://localhost:5000**.

**Health check:**
```bash
curl http://localhost:5000/api/health
```

---

### **3. Frontend Setup**

#### **Install Dependencies**
```bash
cd ../frontend
npm install
```

#### **Configure Environment Variables**
Create a `.env` file in the `frontend/` directory:

```env
# Backend API URL (Vite proxy handles /api in development)
VITE_API_URL=/api

# In production, set to your deployed backend URL:
# VITE_API_URL=https://your-backend.onrender.com/api
```

#### **Start the Development Server**
```bash
npm run dev
```

The frontend should start on **http://localhost:5173**.

---

### **4. Access the Application**

| Endpoint | Description |
|----------|-------------|
| **http://localhost:5173** | Public portfolio (home page) |
| **http://localhost:5173/admin/login** | Admin login |
| **http://localhost:5173/admin/dashboard** | Admin dashboard (protected) |

**Admin credentials** (from `.env`):
- **Email:** `admin@ayushsingh.dev`
- **Password:** `Admin@12345`

---

## 📜 Available Scripts

### **Frontend**
```bash
npm run dev        # Start Vite dev server (http://localhost:5173)
npm run build      # Production build (outputs to dist/)
npm run preview    # Preview production build locally
```

### **Backend**
```bash
npm run dev        # Start server with nodemon (auto-restart on changes)
npm start          # Start server in production mode
npm run seed       # Seed database with admin + sample data
```

---

## 🔐 Admin Dashboard

### **Features**
1. **Overview:** Stats cards (projects count, skills count, total messages, unread messages)
2. **Projects Management:** Add, edit, delete projects with form modal
3. **Skills Management:** Add, edit, delete skills with color picker and level slider
4. **Messages:** View contact form submissions, mark as read, delete

### **Admin Routes** (Protected with JWT)
- `/admin/login` — Admin authentication
- `/admin/dashboard` — Overview page
- `/admin/projects` — Manage projects
- `/admin/skills` — Manage skills
- `/admin/messages` — View contact messages

---

## 📧 Contact Form & Email Notifications

When a user submits the contact form:
1. **Frontend** validates input (name, email, subject, message)
2. **Backend** saves the message to MongoDB
3. **Nodemailer** sends **two emails**:
   - **To you** (admin): notification of new message with full details
   - **To sender**: acknowledgement email thanking them

**Rate limiting:** 3 messages per 15 minutes per IP address.

---

## 🌐 Deployment

### **Frontend (Vercel / Netlify)**

#### **Vercel**
```bash
cd frontend
npm run build
vercel --prod
```

**Environment Variables:**
```
VITE_API_URL=https://your-backend.onrender.com/api
```

#### **Netlify**
1. Connect your GitHub repo
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add environment variable: `VITE_API_URL=https://your-backend.onrender.com/api`

---

### **Backend (Render / Railway / Heroku)**

#### **Render**
1. Create a new **Web Service**
2. Connect your GitHub repo
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables from `.env.example`

**Important:**
- Set `NODE_ENV=production`
- Update `CLIENT_URL` to your deployed frontend URL (for CORS)

---

## 🛡️ Security Best Practices

✅ **JWT tokens** are stored in `localStorage` and sent via `Authorization: Bearer <token>`  
✅ **Passwords** are hashed with **bcrypt** (12 rounds)  
✅ **Rate limiting** on public contact form endpoint  
✅ **Helmet.js** sets secure HTTP headers  
✅ **CORS** restricts API access to allowed origins  
✅ **Input validation** with express-validator  
✅ **Environment variables** for secrets (`.env` excluded from Git)

---

## 🎨 Customization

### **1. Update Personal Information**

**Frontend:**
- `src/sections/Hero.jsx` — Name, title, profile image, social links
- `src/sections/About.jsx` — Bio, education, stats
- `src/sections/Education.jsx` — Timeline, CGPA, university details
- `src/sections/Achievements.jsx` — Add/edit achievements

**Backend:**
- Use the **Admin Dashboard** to manage projects and skills dynamically

---

### **2. Change Theme Colors**

Edit `frontend/tailwind.config.js`:

```js
theme: {
  extend: {
    colors: {
      primary: {
        DEFAULT: '#7C3AED', // Change this
        light: '#A78BFA',
        dark: '#5B21B6',
      },
      accent: {
        DEFAULT: '#3B82F6', // And this
        light: '#93C5FD',
        dark: '#1D4ED8',
      },
    },
  },
}
```

---

### **3. Add New Admin User**

Currently, the system supports one admin. To add more:

1. Update `backend/models/User.js` to support multiple roles
2. Create a registration endpoint (optional)
3. Or manually insert into MongoDB:

```js
const bcrypt = require('bcryptjs')
const hashedPassword = await bcrypt.hash('NewPassword123', 12)
db.users.insertOne({
  email: 'newadmin@example.com',
  password: hashedPassword,
  role: 'admin',
  createdAt: new Date(),
  updatedAt: new Date(),
})
```

---

## 🐛 Troubleshooting

### **Backend won't start**
- Verify `.env` file exists and `MONGO_URI` is correct
- Check MongoDB Atlas: IP whitelist (allow `0.0.0.0/0` for testing)
- Run `npm run seed` to ensure database is populated

### **Contact form emails not sending**
- Use a **Gmail App Password** (not your regular Gmail password)
- Enable "Less secure app access" (deprecated) or use OAuth2 (advanced)
- Check `.env` values: `EMAIL_USER`, `EMAIL_PASS`

### **Admin login fails**
- Verify credentials in `.env` match what you're entering
- Check browser console and network tab for errors
- Confirm backend `/api/auth/login` returns a token

### **CORS errors**
- Update `backend/server.js` → `allowedOrigins` array with your frontend URL
- In production, set `CLIENT_URL` environment variable

---

## 📄 License

This project is licensed under the **MIT License**. Feel free to use, modify, and distribute.

---

## 👨‍💻 Author

**Ayush Singh**  
Computer Science Engineering Student | Full Stack Developer  

- 🌐 Portfolio: [ayushsingh.dev](#)
- 💼 LinkedIn: [linkedin.com/in/ayushsingh](https://linkedin.com/in/ayushsingh)
- 🐙 GitHub: [github.com/ayushsingh](https://github.com/ayushsingh)
- 📧 Email: ayushsingh@email.com

---

## 🙏 Acknowledgments

- **React** + **Vite** for blazing-fast frontend development
- **Tailwind CSS** for rapid UI styling
- **Framer Motion** for smooth animations
- **MongoDB Atlas** for cloud database hosting
- **Render** / **Vercel** for free hosting

---

## 🚀 Future Enhancements

- [ ] Blog section with Markdown support
- [ ] Multi-language support (i18n)
- [ ] Resume upload and download via admin dashboard
- [ ] Analytics dashboard (page views, contact form submissions)
- [ ] OAuth login for admin (Google/GitHub)
- [ ] Image upload for project thumbnails (Cloudinary integration)

---

**Built with ❤️ using the MERN Stack**
