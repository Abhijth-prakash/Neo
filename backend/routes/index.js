const express = require('express')
const Controller = require('../controller/Controller')
const authMiddleware = require('../middleware/authMiddleware')
const router = express()


router.post('/login',Controller.Login)
router.post('/register',Controller.Register)
router.get('/profile', authMiddleware, Controller.getProfile);
router.get('/logout', authMiddleware, Controller.Logout);

module.exports =router