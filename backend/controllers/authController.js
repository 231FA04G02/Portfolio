const User          = require('../models/User')
const generateToken = require('../utils/generateToken')

/**
 * POST /api/auth/login
 * Body: { email, password }
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' })
    }

    // Explicitly select password (it's excluded by default)
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password')
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' })
    }

    const isMatch = await user.comparePassword(password)
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' })
    }

    const token = generateToken(user._id)

    res.status(200).json({
      success: true,
      message: 'Login successful.',
      token,
      user: {
        id:    user._id,
        email: user.email,
        role:  user.role,
      },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * POST /api/auth/logout
 * JWT is stateless — the client just discards the token.
 * This endpoint exists so the frontend has a clean API call to hook into.
 */
const logout = (_req, res) => {
  res.status(200).json({ success: true, message: 'Logged out successfully.' })
}

/**
 * GET /api/auth/me  (protected)
 * Returns the currently authenticated user.
 */
const getMe = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      user: {
        id:        req.user._id,
        email:     req.user.email,
        role:      req.user.role,
        createdAt: req.user.createdAt,
      },
    })
  } catch (err) {
    next(err)
  }
}

module.exports = { login, logout, getMe }
