
import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'


import authRoutes from './routes/authRoutes.js'
import productRoutes from './routes/productRoutes.js'
import orderRoutes from './routes/orderRoutes.js'



const app = express()

// Security headers
app.use(helmet())

// CORS configuration
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}))

// Parse incoming JSON
app.use(express.json({ limit: '10kb' }))

// Parse cookies
app.use(cookieParser())

// Basic API rate limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  standardHeaders: 'draft-8',
  legacyHeaders: false
})

app.use('/api', apiLimiter)
app.use('/api/v1/auth', authRoutes )
app.use('/api/v1/products', productRoutes )
app.use('/api/v1/orders', orderRoutes)



// Health check route
app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'ShopEase API is running'
  })
})

export default app
