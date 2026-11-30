const express = require('express')
const Controller = require('../controller/Controller')
const router = express()


router.post('/login',Controller.Login)
router.post('/register',Controller.Register)

module.exports =router