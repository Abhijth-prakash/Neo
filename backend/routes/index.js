const express = require('express')
const Controller = require('../controller/Controller')
const authMiddleware = require('../middleware/authMiddleware')
const router = express()
const { getMessages } = require('../controller/messageController');

router.post('/auth/login',Controller.Login)
router.post('/auth/register',Controller.Register)
router.get('/auth/profile', authMiddleware, Controller.getProfile);
router.get('/auth/logout', authMiddleware, Controller.Logout);
router.get('/messages', authMiddleware, getMessages);

module.exports =router