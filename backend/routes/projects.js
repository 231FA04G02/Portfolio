const router  = require('express').Router()
const { body } = require('express-validator')
const {
  getProjects, getProject, createProject, updateProject, deleteProject,
} = require('../controllers/projectController')
const { protect, authorize } = require('../middleware/auth')
const validate = require('../middleware/validate')

const projectRules = [
  body('title').notEmpty().withMessage('Title is required.').trim(),
  body('description').notEmpty().withMessage('Description is required.').trim(),
  body('category').optional().isIn(['Web','ML','IoT','Mobile','Other']).withMessage('Invalid category.'),
  body('level').optional().isInt({ min: 0, max: 100 }),
]

// Public
router.get('/',    getProjects)
router.get('/:id', getProject)

// Admin only
router.post(   '/',    protect, authorize('admin'), projectRules, validate, createProject)
router.put(    '/:id', protect, authorize('admin'), projectRules, validate, updateProject)
router.delete( '/:id', protect, authorize('admin'), deleteProject)

module.exports = router
