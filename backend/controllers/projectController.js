const Project = require('../models/Project')

/** GET /api/projects — public */
const getProjects = async (req, res, next) => {
  try {
    const { category, featured } = req.query
    const filter = {}
    if (category) filter.category = category
    if (featured !== undefined) filter.featured = featured === 'true'

    const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 })
    res.status(200).json({ success: true, count: projects.length, data: projects })
  } catch (err) {
    next(err)
  }
}

/** GET /api/projects/:id — public */
const getProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)
    if (!project) return res.status(404).json({ success: false, message: 'Project not found.' })
    res.status(200).json({ success: true, data: project })
  } catch (err) {
    next(err)
  }
}

/** POST /api/projects — admin only */
const createProject = async (req, res, next) => {
  try {
    const project = await Project.create(req.body)
    res.status(201).json({ success: true, message: 'Project created.', data: project })
  } catch (err) {
    next(err)
  }
}

/** PUT /api/projects/:id — admin only */
const updateProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    })
    if (!project) return res.status(404).json({ success: false, message: 'Project not found.' })
    res.status(200).json({ success: true, message: 'Project updated.', data: project })
  } catch (err) {
    next(err)
  }
}

/** DELETE /api/projects/:id — admin only */
const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id)
    if (!project) return res.status(404).json({ success: false, message: 'Project not found.' })
    res.status(200).json({ success: true, message: 'Project deleted.' })
  } catch (err) {
    next(err)
  }
}

module.exports = { getProjects, getProject, createProject, updateProject, deleteProject }
