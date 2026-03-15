const sgMail = require("@sendgrid/mail")

sgMail.setApiKey(process.env.SENDGRID_API_KEY)

const sendEmail = async ({ to, subject, text, html }) => {
    const msg = {
        to,
        from: process.env.EMAIL, // verified sender
        subject,
        text,
        html
    }

    try {
        await sgMail.send(msg)
        console.log('Email sent!')
    }
    catch (error) {
    console.error("SendGrid error:", error.response?.body || error.message)
}
}

const recieveEmail = async ({ replyTo, subject, text, html }) => {
    const msg = {
        to: process.env.EMAIL,   // your email 
        from: process.env.EMAIL, // verified sender
        replyTo,                 // recipient
        subject,
        text,
        html
    }

    try {
        await sgMail.send(msg)
        console.log('Email recieved!')
    } catch (error) {
        console.error("SendGrid error:", error.response?.body || error.message)
    }
}

module.exports = {
    sendEmail,
    recieveEmail
}