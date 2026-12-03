const Skill = require('../models/Skill')

/** GET /api/skills — public */
const getSkills = async (req, res, next) => {
  try {
    const { category } = req.query
    const filter = category ? { category } : {}
    const skills = await Skill.find(filter).sort({ category: 1, order: 1 })
    res.status(200).json({ success: true, count: skills.length, data: skills })
  } catch (err) {
    next(err)
  }
}

/** POST /api/skills — admin only */
const createSkill = async (req, res, next) => {
  try {
    const skill = await Skill.create(req.body)
    res.status(201).json({ success: true, message: 'Skill created.', data: skill })
  } catch (err) {
    next(err)
  }
}

/** PUT /api/skills/:id — admin only */
const updateSkill = async (req, res, next) => {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    })
    if (!skill) return res.status(404).json({ success: false, message: 'Skill not found.' })
    res.status(200).json({ success: true, message: 'Skill updated.', data: skill })
  } catch (err) {
    next(err)
  }
}

/** DELETE /api/skills/:id — admin only */
const deleteSkill = async (req, res, next) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id)
    if (!skill) return res.status(404).json({ success: false, message: 'Skill not found.' })
    res.status(200).json({ success: true, message: 'Skill deleted.' })
  } catch (err) {
    next(err)
  }
}

module.exports = { getSkills, createSkill, updateSkill, deleteSkill }
