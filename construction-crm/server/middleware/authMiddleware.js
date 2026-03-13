const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const asyncHandler = require('express-async-handler');
const { resolveRole } = require('../constants/roles');

/**
 * Protect routes - Verify JWT access token
 */
exports.protect = asyncHandler(async (req, res, next) => {
  let token;

  // Check for token in Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  // Make sure token exists
  if (!token) {
    res.status(401);
    throw new Error('Not authorized to access this route');
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Get user from token (exclude password)
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      res.status(401);
      throw new Error('User not found');
    }

    // Check if user is active
    if (!req.user.isActive) {
      res.status(403);
      throw new Error('User account is inactive');
    }

    // Normalize legacy role labels (e.g., manager -> admin_manager)
    req.user.role = resolveRole(req.user.role);

    next();
  } catch (error) {

      if (error.name === 'TokenExpiredError') {
      res.status(401);
      throw new Error('Token expired. Please login again.');
    }
    
    if (error.name === 'JsonWebTokenError') {
      res.status(401);
      throw new Error('Invalid token. Please login again.');
    }

    if (error.name === 'NotBeforeError') {
      res.status(401);
      throw new Error('Token not active yet.');
    }

    // If it's already our custom error, re-throw it
    if (error.message.includes('User not found') || 
        error.message.includes('account has been deactivated')) {
      throw error;
    }
    res.status(401);
    throw new Error('Not authorized to access this route');
  }
});

/**
 * Authorize based on user roles
 * @param  {...string} roles - Allowed roles
 */
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      res.status(401);
      throw new Error('Not authorized');
    }

    const normalizedRole = resolveRole(req.user.role);

    if (!roles.includes(normalizedRole)) {
      res.status(403);
      throw new Error(
        `User role '${req.user.role}' is not authorized to access this route`
      );
    }

    next();
  };
};
