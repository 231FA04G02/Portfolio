const mongoose = require('mongoose')

const projectSchema = new mongoose.Schema(
  {
    title: {
      type:     String,
      required: [true, 'Project title is required'],
      trim:     true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type:     String,
      required: [true, 'Project description is required'],
      trim:     true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    longDescription: {
      type:  String,
      trim:  true,
      default: '',
    },
    image: {
      type:    String,
      default: '',
    },
    tags: {
      type:    [String],
      default: [],
    },
    github: {
      type:  String,
      trim:  true,
      default: '',
      match: [/^https?:\/\//, 'GitHub URL must start with http(s)://'],
    },
    live: {
      type:  String,
      trim:  true,
      default: '',
    },
    featured: {
      type:    Boolean,
      default: false,
    },
    category: {
      type:    String,
      enum:    ['Web', 'ML', 'IoT', 'Mobile', 'Other'],
      default: 'Web',
    },
    order: {
      type:    Number,
      default: 0,
    },
  },
  { timestamps: true }
)

// Sort by order ascending, then newest first
projectSchema.index({ order: 1, createdAt: -1 })

module.exports = mongoose.model('Project', projectSchema)
