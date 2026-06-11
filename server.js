const express = require ('express')
const cors = require('cors')
require('dotenv').config()
const dashboardRoute = require('./routes/dashboardRoute');
const db = require('./config/db')

const app = express()

const port = process.env.PORT || 5003

app.get('/', (req, res) => {
    res.send('Server is Starting')
})

app.use(express.json())
app.use(cors())

app.use('/dashboard', dashboardRoute)

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
})