const express = require('express');
const Controller = require('../controller/Controller');
const authMiddleware = require('../middleware/authMiddleware');

const { getMessages } = require('../controller/messageController');
const passport = require('../config/passport')

const router = express.Router();

// Authentication routes
router.post('/auth/login', Controller.Login);
router.post('/auth/register', Controller.Register);
router.get('/auth/profile', authMiddleware, Controller.getProfile);
router.get('/auth/logout', authMiddleware, Controller.Logout);

// Message routes
router.get('/messages', authMiddleware, getMessages);

router.get(
    '/auth/google',
    (req, res, next) => {
        console.log('Google login route reached');
        next();
    },
    passport.authenticate('google', {
        scope: ['profile', 'email'],
        prompt: 'select_account',
        session: false
    })
);

// Google OAuth callback
router.get(
    '/auth/google/callback',
    passport.authenticate('google', {
        session: false,
        failureRedirect: `${process.env.CLIENT_URL}/auth/login?error=google_auth_failed`
    }),
    Controller.googleAuthCallback
);

module.exports = router;