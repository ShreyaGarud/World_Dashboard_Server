const express = require ('Express')
require('dotenv').config()
const dashboardRoute = require('./routes/dashboardToute')
const app = express()

const port = process.env.PORT || 5003

app.get('/', (req, res) => {
    res.send('Server is Starting')
})

app.use(express.json())

app.use('/dashboard', dashboardRoute)

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
})