const express = require('express')
const Controller = require('../controller/Controller')
const router = express()


router.get('/login',Controller.Login)

module.exports =router