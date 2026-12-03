const router  = require('express').Router()
const { body } = require('express-validator')
const { getSkills, createSkill, updateSkill, deleteSkill } = require('../controllers/skillController')
const { protect, authorize } = require('../middleware/auth')
const validate = require('../middleware/validate')

const skillRules = [
  body('name').notEmpty().withMessage('Skill name is required.').trim(),
  body('level').isInt({ min: 0, max: 100 }).withMessage('Level must be 0–100.'),
  body('category')
    .isIn(['programming','frontend','backend','database','tools'])
    .withMessage('Invalid category.'),
]

// Public
router.get('/', getSkills)

// Admin only
router.post(   '/',    protect, authorize('admin'), skillRules, validate, createSkill)
router.put(    '/:id', protect, authorize('admin'), skillRules, validate, updateSkill)
router.delete( '/:id', protect, authorize('admin'), deleteSkill)

module.exports = router
