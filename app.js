require('dotenv').config();

const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const app = express()


// middlewares
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: false }))


// routes
const mailRoutes = require('./routes/mail.routes.js')


app.use('/api/mail', mailRoutes)
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'mail app.js is listening'
    })
})


// connect DB
const PORT = process.env.PORT || 5000

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log('connected to database')

        app.listen(PORT, () => {
            console.log('server is listening or port 5000..')
        })

    }
    catch (err) {
        console.log('Database connection failed', err)
        process.exit(1)
    }
}

connectDB()
console.log(process.env.MONGO_URL)
