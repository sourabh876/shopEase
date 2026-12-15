
import express from 'express'
import rateLimit from 'express-rate-limit'


import {
  register,
  verifyRegistrationOTP,
  resendRegistrationOTP,
  forgotPassword,
  verifyResetOTP,
  resetPassword,
  login,
  logout,
  getMe,
  getAllCustomers,
  getCustomerDetails,
  updateCustomerStatus
} from '../controllers/authController.js'


import { protect, authorize } from '../middleware/authMiddleware.js'

const router = express.Router()

// Limit repeated login attempts
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many login attempts. Please try again later.'
  }
})


const otpRequestLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many OTP requests. Please try again later.'
  }
})


const otpVerifyLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many verification attempts. Please try again later.'
  }
})


router.post('/register', otpRequestLimiter, register)

router.post(
  '/verify-registration-otp',
  otpVerifyLimiter,
  verifyRegistrationOTP
)

router.post(
  '/resend-registration-otp',
  otpRequestLimiter,
  resendRegistrationOTP
)

router.post(
  '/forgot-password',
  otpRequestLimiter,
  forgotPassword
)

router.post(
  '/verify-reset-otp',
  otpVerifyLimiter,
  verifyResetOTP
)

router.post(
  '/reset-password',
  otpVerifyLimiter,
  resetPassword
)

router.post('/login', loginLimiter, login)

router.post('/logout', logout)

router.get('/me', protect, getMe)

router.get(
  '/admin/customers',
  protect,
  authorize('admin'),
  getAllCustomers
)


router.patch(
  '/admin/customers/:id/status',
  protect,
  authorize('admin'),
  updateCustomerStatus
)

router.get(
  '/admin/customers/:id',
  protect,
  authorize('admin'),
  getCustomerDetails
)

export default router


