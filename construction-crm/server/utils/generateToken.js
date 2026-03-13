const jwt = require('jsonwebtoken');
const RefreshToken = require('../models/refreshTokenModel');

/**
 * Generate JWT Access Token (short-lived)
 * @param {string} userId - User ID
 * @returns {string} JWT token
 */
const generateAccessToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '15m'
  });
};

/**
 * Generate and store JWT Refresh Token (long-lived)
 * @param {string} userId - User ID
 * @returns {Promise<string>} Refresh token
 */
const generateRefreshToken = async (userId) => {
  // Generate refresh token
  const refreshToken = jwt.sign({ id: userId }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRE || '7d'
  });

  // Calculate expiry date
  const expiresAt = new Date();
  const expiryDays = parseInt(process.env.JWT_COOKIE_EXPIRE) || 7;
  expiresAt.setDate(expiresAt.getDate() + expiryDays);

  // Store in database
  await RefreshToken.create({
    user: userId,
    token: refreshToken,
    expiresAt
  });

  return refreshToken;
};

/**
 * Generate both access and refresh tokens
 * @param {string} userId - User ID
 * @returns {Promise<{accessToken: string, refreshToken: string}>}
 */
const generateTokens = async (userId) => {
  const accessToken = generateAccessToken(userId);
  const refreshToken = await generateRefreshToken(userId);

  return { accessToken, refreshToken };
};

/**
 * Send token response with cookie
 * @param {Object} user - User object
 * @param {number} statusCode - HTTP status code
 * @param {Object} res - Express response object
 */
const sendTokenResponse = async (user, statusCode, res) => {
  // Create tokens
  const { accessToken, refreshToken } = await generateTokens(user._id);

  // Cookie options
  const cookieOptions = {
    expires: new Date(
      Date.now() + (process.env.JWT_COOKIE_EXPIRE || 7) * 24 * 60 * 60 * 1000
    ),
    httpOnly: true, // Prevent XSS attacks
    secure: process.env.NODE_ENV === 'production', // Use HTTPS in production
    sameSite: 'strict' // CSRF protection
  };

  // Send response
  res
    .status(statusCode)
    .cookie('refreshToken', refreshToken, cookieOptions)
    .json({
      success: true,
      accessToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        isActive: user.isActive
      }
    });
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  generateTokens,
  sendTokenResponse
};
