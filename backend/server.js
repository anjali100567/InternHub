import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './src/config/db.js'
import authRoutes from './src/routes/authRoutes.js'
import jobRoutes from './src/routes/jobRoutes.js'
import applicationRoutes from './src/routes/applicationRoutes.js'
import { notFound, errorHandler } from './src/middleware/errorMiddleware.js'

dotenv.config()
connectDB()

const app = express()
app.use(cors({ origin: process.env.CLIENT_URL || true, credentials: true }))
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/jobs', jobRoutes)
app.use('/api/applications', applicationRoutes)
app.get('/', (req, res) => res.send('API is running...'))

app.use(notFound)
app.use(errorHandler)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
