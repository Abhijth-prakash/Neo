const express = require('express');
const Controller = require('../controller/Controller');
const authMiddleware = require('../middleware/authMiddleware');

const { getMessages } = require('../controller/messageController');
const passport = require('../config/passport');
const { createSocketTicket } = require('../utils/socketTicket');

const router = express.Router();

// Authentication routes
router.post('/auth/login', Controller.Login);
router.post('/auth/register', Controller.Register);
router.get('/auth/profile', authMiddleware, Controller.getProfile);
router.post('/auth/logout', authMiddleware, Controller.Logout);

router.post('/auth/socket-ticket', authMiddleware, (req, res) => {
    try {
        res.set('Cache-Control', 'private, no-store');
        return res.json({ ticket: createSocketTicket(req.user) });
    } catch (error) {
        return res.status(401).json({ message: 'Session expired' });
    }
});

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