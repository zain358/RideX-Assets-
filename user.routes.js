
const express = require('express');
const router = express.Router();
const { body } = require('express-validator');

const userController = require('../controllers/user.controller');
const authMiddleware = require('../middlewares/auth.middleware');

// User Registration
router.post('/register', [
    body('fullname.firstname')
        .trim()
        .notEmpty()
        .withMessage('First name is required')
        .isLength({ min: 3 })
        .withMessage('First name must be at least 3 characters long'),

    body('fullname.lastname')
        .trim()
        .notEmpty()
        .withMessage('Last name is required'),

    body('email')
        .trim()
        .isEmail()
        .withMessage('Invalid Email'),

    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long')
], userController.registerUser);

// User Login
router.post('/login', [
    body('email')
        .trim()
        .isEmail()
        .withMessage('Invalid Email'),

    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long')
], userController.loginUser);

// User Profile
router.get(
    '/profile',
    authMiddleware.authUser,
    userController.getUserProfile
);

// Forgot Password
router.post('/forgot-password', [
    body('email')
        .trim()
        .isEmail()
        .withMessage('Invalid Email')
], userController.forgotPassword);

// Reset Password
router.post('/reset-password', [
    body('email')
        .trim()
        .isEmail()
        .withMessage('Invalid Email'),

    body('otp')
        .isLength({ min: 6, max: 6 })
        .withMessage('OTP must be 6 digits'),

    body('newPassword')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long')
], userController.resetPassword);

module.exports = router;