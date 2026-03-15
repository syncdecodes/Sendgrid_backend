const express = require('express')
const routes = express.Router()

const emailLimiter = require('../utils/express-rate-limit.js')

const {
    sendMail,
    getMailLogs
} = require('../controllers/mail.controller')

routes.get('/logs/:browserId', getMailLogs)
routes.post('/send', emailLimiter, sendMail)

module.exports = routes