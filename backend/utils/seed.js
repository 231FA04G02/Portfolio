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
        title: 'Smart Irrigation System',
        description: 'IoT-based smart irrigation with GPS tracking and weather API integration.',
        longDescription: 'Built using Arduino and a React dashboard. Integrates OpenWeather API for forecast-based irrigation decisions.',
        tags: ['IoT', 'React', 'Node.js', 'MongoDB', 'Python'],
        github: 'https://github.com/ayushsingh/smart-irrigation',
        featured: true, category: 'IoT', order: 1,
      },
      {
        title: 'Stress Detection via Interviews',
        description: 'ML project using audio features and Random Forest classification to detect interview stress.',
        tags: ['Python', 'Machine Learning', 'scikit-learn', 'Flask'],
        github: 'https://github.com/ayushsingh/stress-detection',
        featured: true, category: 'ML', order: 2,
      },
      {
        title: 'Where Is My Bus',
        description: 'Full-stack web app for real-time bus tracking and route management.',
        tags: ['React', 'Node.js', 'MongoDB', 'Leaflet.js'],
        github: 'https://github.com/ayushsingh/where-is-my-bus',
        live: 'https://whereismybus.vercel.app',
        featured: true, category: 'Web', order: 3,
      },
      {
        title: 'Diagnosis Center',
        description: 'Healthcare management web application for diagnosis centers.',
        tags: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT'],
        github: 'https://github.com/ayushsingh/diagnosis-center',
        featured: false, category: 'Web', order: 4,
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
