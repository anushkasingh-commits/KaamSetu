require('dotenv').config()
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')

const authRoutes = require('./routes/auth')
const jobRoutes = require('./routes/jobs')

const app = express()

app.use(cors())
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'KaamSetu server is running' })
})

app.use('/api/auth', authRoutes)
app.use('/api/jobs', jobRoutes)

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected')
    app.listen(process.env.PORT || 5000, () => {
      console.log('Server running on port ' + (process.env.PORT || 5000))
    })
  })
  .catch((err) => {
    console.log('MongoDB connection failed:', err.message)
  })