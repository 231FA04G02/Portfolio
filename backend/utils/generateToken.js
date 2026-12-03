const jwt = require('jsonwebtoken')

/**
 * Signs and returns a JWT for a given user id.
 * @param {string} id - Mongoose User._id
 */
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  })
}

module.exports = generateToken
