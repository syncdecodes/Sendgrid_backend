const { sendEmail } = require('../config/sendgridmail.config.js')
const { generateAlias } = require('../utils/alias-generator.js')

/** @type {import('mongoose').Model<any>} */
const User = require('../model/user.model.js')
/** @type {import('mongoose').Model<any>} */
const Email = require('../model/email.model.js')


const sendMail = async (req, res) => {
    try {
        const { email, browserId } = req.body

        if (!email) {
            return res.status(400).json({
                message: "Email is required"
            })
        }

        if (!browserId) {
            return res.status(400).json({
                message: "Browser ID is required"
            });
        }

        if (!email.endsWith("@gmail.com")) {
            return res.status(400).json({
                message: "Only Gmail allowed"
            });
        }

        /* ===============================
           Find or Create User
        ============================== */

        let user = await User.findOne({ browserId })

        if (!user) {
            user = await User.create({
                browserId,
                alias: generateAlias(),
                ip: req.ip,
                userAgent: req.header['user-agent']
            })
        }

        /* ===============================
           Send Email
        ============================== */

        await sendEmail({
            to: email,
            subject: "Test Email",
            text: "Test Email from Nexus Mail",
            html: "<h1>Test Email from sendgrid service - Nexus Mail</h1>"
        })

        /* ===============================
           Save Email Log
        ============================== */

        await Email.create({
            user: user._id,
            email,
            status: "DELIVERED"
        })

        res.status(200).json({
            message: "Email sent successfully",
            alias: user.alias
        })

    }
    catch (error) {
        console.log(error.message)
        res.status(500).json({
            message: "Error sending email"
        })
    }
}


const getMailLogs = async (req, res) => {
    try {

        const { browserId } = req.params

        const user = await User.findOne({ browserId })

        if (!user) {
            return res.status(200).json({ data: [] })
        }

        const logs = await Email
            .find({ user: user._id })
            .sort({ createdAt: -1 })
            .limit(20)

        res.status(200).json({
            success: true,
            data: logs
        })
    }
    catch (error) {
        console.log(error.message)
        res.status(500).json({
            success: false,
            message: 'Failed to fetch logs'
        })
    }
}


module.exports = {
    sendMail,
    getMailLogs
}