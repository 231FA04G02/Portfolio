const mongoose = require('mongoose')

const skillSchema = new mongoose.Schema(
  {
    name: {
      type:     String,
      required: [true, 'Skill name is required'],
      trim:     true,
      maxlength: [50, 'Skill name cannot exceed 50 characters'],
    },
    level: {
      type:    Number,
      required: [true, 'Skill level is required'],
      min:     [0,   'Level must be between 0 and 100'],
      max:     [100, 'Level must be between 0 and 100'],
    },
    category: {
      type:    String,
      required: [true, 'Category is required'],
      enum:    ['programming', 'frontend', 'backend', 'database', 'tools'],
    },
    icon: {
      type:    String,
      default: '', // react-icons identifier stored as string e.g. "SiReact"
    },
    color: {
      type:    String,
      default: '#7C3AED',
    },
    order: {
      type:    Number,
      default: 0,
    },
  },
  { timestamps: true }
)

skillSchema.index({ category: 1, order: 1 })

module.exports = mongoose.model('Skill', skillSchema)
