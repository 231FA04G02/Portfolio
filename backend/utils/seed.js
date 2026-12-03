/**
 * Seed script — creates the admin user and sample projects/skills.
 * Run once: npm run seed
 */
require('dotenv').config()
const mongoose = require('mongoose')
const bcrypt   = require('bcryptjs')
const User     = require('../models/User')
const Project  = require('../models/Project')
const Skill    = require('../models/Skill')

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI)
  console.log('Connected to MongoDB')

  /* ── Admin user ── */
  const existing = await User.findOne({ email: process.env.ADMIN_EMAIL })
  if (!existing) {
    await User.create({
      email:    process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      role:     'admin',
    })
    console.log(`✅ Admin created: ${process.env.ADMIN_EMAIL}`)
  } else {
    console.log('ℹ️  Admin already exists — skipping.')
  }

  /* ── Sample projects ── */
  const projectCount = await Project.countDocuments()
  if (projectCount === 0) {
    await Project.insertMany([
      {
        title: 'Smart Agriculture IoT System',
        description: 'IoT-based smart irrigation with real-time GPS tracking and weather API integration.',
        longDescription: 'Built using Arduino, Raspberry Pi, and a React dashboard. Integrates OpenWeather API for forecast-based irrigation decisions and stores sensor data in MongoDB.',
        tags: ['IoT', 'React', 'Node.js', 'MongoDB', 'Python', 'REST API'],
        github: 'https://github.com/231FA04G02/smartAgriculture',
        featured: true, category: 'IoT', order: 1,
      },
      {
        title: 'Cyberbullying Detection System',
        description: 'ML-powered web app that detects and prevents cyberbullying using NLP and sentiment analysis.',
        longDescription: 'Full-stack MERN application with ML model integration. Uses NLP techniques for real-time text analysis and bullying classification.',
        tags: ['React', 'Node.js', 'Machine Learning', 'NLP', 'MongoDB', 'Express'],
        github: 'https://github.com/231FA04G02/cyberbullying',
        featured: true, category: 'ML', order: 2,
      },
      {
        title: 'Where Is My Bus',
        description: 'Full-stack web app for real-time bus location tracking and route management with live GPS.',
        longDescription: 'React frontend with Leaflet.js for interactive maps, Node.js/Express backend, and MongoDB. Features real-time bus location tracking and ETA predictions.',
        tags: ['React', 'Node.js', 'MongoDB', 'Leaflet.js', 'Express', 'JWT', 'GPS'],
        github: 'https://github.com/231FA04G02/where-is-my-bus',
        featured: true, category: 'Web', order: 3,
      },
      {
        title: 'Anti-Rape Safety App',
        description: 'Women safety application with SOS alerts, real-time location sharing, and emergency notifications.',
        longDescription: 'MERN stack application with geofencing, background location tracking, and instant alert system. Features admin dashboard for monitoring active alerts.',
        tags: ['React', 'Node.js', 'MongoDB', 'Express', 'Geolocation', 'JWT'],
        github: 'https://github.com/231FA04G02/Anti-Rape',
        featured: true, category: 'Web', order: 4,
      },
      {
        title: 'Portfolio Website',
        description: 'Modern responsive personal portfolio with admin dashboard for content management.',
        longDescription: 'Full-stack MERN application with dark-themed glassmorphism UI, Framer Motion animations, JWT authentication, and admin panel for managing projects, skills, and messages.',
        tags: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS', 'Framer Motion', 'JWT'],
        github: 'https://github.com/231FA04G02/portfolio',
        featured: false, category: 'Web', order: 5,
      },
    ])
    console.log('✅ Sample projects seeded.')
  } else {
    console.log('ℹ️  Projects already exist — skipping.')
  }

  /* ── Sample skills ── */
  const skillCount = await Skill.countDocuments()
  if (skillCount === 0) {
    await Skill.insertMany([
      { name: 'Python',      level: 85, category: 'programming', color: '#3776AB', order: 1 },
      { name: 'Java',        level: 75, category: 'programming', color: '#ED8B00', order: 2 },
      { name: 'C++',         level: 72, category: 'programming', color: '#00599C', order: 3 },
      { name: 'HTML',        level: 92, category: 'frontend',    color: '#E34F26', order: 1 },
      { name: 'CSS',         level: 88, category: 'frontend',    color: '#1572B6', order: 2 },
      { name: 'JavaScript',  level: 85, category: 'frontend',    color: '#F7DF1E', order: 3 },
      { name: 'React.js',    level: 80, category: 'frontend',    color: '#61DAFB', order: 4 },
      { name: 'Tailwind CSS',level: 82, category: 'frontend',    color: '#06B6D4', order: 5 },
      { name: 'Node.js',     level: 78, category: 'backend',     color: '#339933', order: 1 },
      { name: 'Express.js',  level: 75, category: 'backend',     color: '#FFFFFF', order: 2 },
      { name: 'MongoDB',     level: 76, category: 'database',    color: '#47A248', order: 1 },
      { name: 'MySQL',       level: 70, category: 'database',    color: '#4479A1', order: 2 },
      { name: 'Git',         level: 82, category: 'tools',       color: '#F05032', order: 1 },
      { name: 'GitHub',      level: 85, category: 'tools',       color: '#FFFFFF', order: 2 },
      { name: 'Docker',      level: 55, category: 'tools',       color: '#2496ED', order: 3 },
    ])
    console.log('✅ Sample skills seeded.')
  } else {
    console.log('ℹ️  Skills already exist — skipping.')
  }

  await mongoose.disconnect()
  console.log('Done. Disconnected.')
  process.exit(0)
}

run().catch(err => {
  console.error('❌ Seed error:', err)
  process.exit(1)
})
