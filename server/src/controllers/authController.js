
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

import EmailOTP from '../models/EmailOTP.js'

import { sendOTPEmail } from '../services/emailService.js'
import User from '../models/User.js'
import {
  registerSchema,
  loginSchema,
  emailSchema,
  verifyRegistrationOtpSchema,
  verifyResetOtpSchema,
  resetPasswordSchema
} from '../utils/authValidation.js'


import {
  generateOTP,
  hashOTP,
  verifyOTP,
  generateResetToken,
  hashResetToken,
  verifyResetToken,
  getOTPExpiry,
  getResetTokenExpiry,
  OTP_RESEND_COOLDOWN_MS,
  MAX_OTP_ATTEMPTS
} from '../utils/otpUtils.js'

import Order from '../models/Order.js'
import mongoose from 'mongoose'

// Cookie configuration
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/',
  maxAge: 7 * 24 * 60 * 60 * 1000
}

// Create JWT and send it as a cookie
function sendToken(user, statusCode, res) {
  const token = jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  )

  res.cookie('token', token, cookieOptions)

  res.status(statusCode).json({
    success: true,
    message: 'Authentication successful',
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  })
}


export async function register(req, res) {
  try {
    const validation = registerSchema.safeParse(req.body)

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        errors: validation.error.flatten().fieldErrors
      })
    }

    const { name, email, password } = validation.data

    const existingUser = await User.findOne({ email })

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists'
      })
    }

    // Check whether the user recently requested an OTP.
    const existingOTP = await EmailOTP.findOne({
      email,
      purpose: 'registration'
    })

    if (
      existingOTP?.lastSentAt &&
      Date.now() - existingOTP.lastSentAt.getTime() <
        OTP_RESEND_COOLDOWN_MS
    ) {
      return res.status(429).json({
        success: false,
        message: 'Please wait before requesting another OTP'
      })
    }

    const otp = generateOTP()
    const passwordHash = await bcrypt.hash(password, 12)

    await EmailOTP.findOneAndUpdate(
      { email, purpose: 'registration' },
      {
        $set: {
          otpHash: hashOTP(otp),
          expiresAt: getOTPExpiry(),
          attempts: 0,
          lastSentAt: new Date(),
          pendingRegistration: {
            name,
            passwordHash
          },
          resetTokenHash: null,
          verifiedAt: null
        }
      },
      {
        upsert: true,
        new: true,
        runValidators: true
      }
    )

    try {
      await sendOTPEmail({
        to: email,
        otp,
        purpose: 'registration'
      })
    } catch (emailError) {
      console.error('Registration OTP email error:', emailError)

      await EmailOTP.deleteOne({
        email,
        purpose: 'registration'
      })

      return res.status(500).json({
        success: false,
        message: 'Unable to send verification email. Please try again.'
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Verification OTP sent to your email',
      email
    })

  } catch (error) {
    console.error('Registration OTP error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to start registration right now'
    })
  }
}


export async function verifyRegistrationOTP(req, res) {
  try {
    const validation =
      verifyRegistrationOtpSchema.safeParse(req.body)

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        errors: validation.error.flatten().fieldErrors
      })
    }

    const { email, otp } = validation.data

    const otpRecord = await EmailOTP.findOne({
      email,
      purpose: 'registration'
    })

    if (!otpRecord || !otpRecord.pendingRegistration) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired OTP. Please register again.'
      })
    }

    if (otpRecord.expiresAt <= new Date()) {
      await EmailOTP.deleteOne({ _id: otpRecord._id })

      return res.status(400).json({
        success: false,
        message: 'OTP has expired. Please request a new one.'
      })
    }

    if (otpRecord.attempts >= MAX_OTP_ATTEMPTS) {
      await EmailOTP.deleteOne({ _id: otpRecord._id })

      return res.status(429).json({
        success: false,
        message: 'Too many incorrect attempts. Please register again.'
      })
    }

    if (!verifyOTP(otp, otpRecord.otpHash)) {
      otpRecord.attempts += 1
      await otpRecord.save()

      return res.status(400).json({
        success: false,
        message: 'Incorrect OTP'
      })
    }

    // Create the actual user only after OTP verification.
    const user = await User.create({
      name: otpRecord.pendingRegistration.name,
      email,
      password: otpRecord.pendingRegistration.passwordHash,
      role: 'customer'
    })

    await EmailOTP.deleteOne({ _id: otpRecord._id })

    return sendToken(user, 201, res)

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists'
      })
    }

    console.error('Registration OTP verification error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to verify registration right now'
    })
  }
}



export async function resendRegistrationOTP(req, res) {
  try {
    const validation = emailSchema.safeParse(req.body)

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: 'Enter a valid email address'
      })
    }

    const { email } = validation.data

    const otpRecord = await EmailOTP.findOne({
      email,
      purpose: 'registration'
    })

    if (!otpRecord || !otpRecord.pendingRegistration) {
      return res.status(400).json({
        success: false,
        message: 'Registration request not found. Please register again.'
      })
    }

    if (
      Date.now() - otpRecord.lastSentAt.getTime() <
      OTP_RESEND_COOLDOWN_MS
    ) {
      return res.status(429).json({
        success: false,
        message: 'Please wait 60 seconds before requesting another OTP'
      })
    }

    const otp = generateOTP()

    otpRecord.otpHash = hashOTP(otp)
    otpRecord.expiresAt = getOTPExpiry()
    otpRecord.attempts = 0
    otpRecord.lastSentAt = new Date()

    await otpRecord.save()

    await sendOTPEmail({
      to: email,
      otp,
      purpose: 'registration'
    })

    return res.status(200).json({
      success: true,
      message: 'A new verification OTP has been sent'
    })

  } catch (error) {
    console.error('Resend registration OTP error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to resend OTP right now'
    })
  }
}



export async function forgotPassword(req, res) {
  try {
    const validation = emailSchema.safeParse(req.body)

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: 'Enter a valid email address'
      })
    }

    const { email } = validation.data

    const genericResponse = {
      success: true,
      message: 'If an account exists with this email, a password reset OTP has been sent.'
    }

    const user = await User.findOne({
      email,
      isActive: true
    })

    // Do not reveal whether an email is registered.
    if (!user) {
      return res.status(200).json(genericResponse)
    }

    const existingOTP = await EmailOTP.findOne({
      email,
      purpose: 'password_reset'
    })

    if (
      existingOTP?.lastSentAt &&
      Date.now() - existingOTP.lastSentAt.getTime() <
        OTP_RESEND_COOLDOWN_MS
    ) {
      return res.status(200).json(genericResponse)
    }

    const otp = generateOTP()

    await EmailOTP.findOneAndUpdate(
      { email, purpose: 'password_reset' },
      {
        $set: {
          otpHash: hashOTP(otp),
          expiresAt: getOTPExpiry(),
          attempts: 0,
          lastSentAt: new Date(),
          pendingRegistration: null,
          resetTokenHash: null,
          verifiedAt: null
        }
      },
      {
        upsert: true,
        new: true,
        runValidators: true
      }
    )

    await sendOTPEmail({
      to: email,
      otp,
      purpose: 'password_reset'
    })

    return res.status(200).json(genericResponse)

  } catch (error) {
    console.error('Forgot password error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to process your request right now'
    })
  }
}



export async function verifyResetOTP(req, res) {
  try {
    const validation = verifyResetOtpSchema.safeParse(req.body)

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        errors: validation.error.flatten().fieldErrors
      })
    }

    const { email, otp } = validation.data

    const otpRecord = await EmailOTP.findOne({
      email,
      purpose: 'password_reset'
    })

    if (!otpRecord || !otpRecord.otpHash) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired OTP'
      })
    }

    if (otpRecord.expiresAt <= new Date()) {
      await EmailOTP.deleteOne({ _id: otpRecord._id })

      return res.status(400).json({
        success: false,
        message: 'OTP has expired. Please request another one.'
      })
    }

    if (otpRecord.attempts >= MAX_OTP_ATTEMPTS) {
      await EmailOTP.deleteOne({ _id: otpRecord._id })

      return res.status(429).json({
        success: false,
        message: 'Too many incorrect attempts. Please request another OTP.'
      })
    }

    if (!verifyOTP(otp, otpRecord.otpHash)) {
      otpRecord.attempts += 1
      await otpRecord.save()

      return res.status(400).json({
        success: false,
        message: 'Incorrect OTP'
      })
    }

    const resetToken = generateResetToken()

    otpRecord.otpHash = null
    otpRecord.resetTokenHash = hashResetToken(resetToken)
    otpRecord.verifiedAt = new Date()
    otpRecord.expiresAt = getResetTokenExpiry()

    await otpRecord.save()

    return res.status(200).json({
      success: true,
      message: 'OTP verified. You can now reset your password.',
      resetToken
    })

  } catch (error) {
    console.error('Verify reset OTP error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to verify OTP right now'
    })
  }
}




export async function resetPassword(req, res) {
  try {
    const validation = resetPasswordSchema.safeParse(req.body)

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        errors: validation.error.flatten().fieldErrors
      })
    }

    const { email, resetToken, newPassword } = validation.data

    const otpRecord = await EmailOTP.findOne({
      email,
      purpose: 'password_reset',
      verifiedAt: { $ne: null }
    })

    if (!otpRecord || otpRecord.expiresAt <= new Date()) {
      return res.status(400).json({
        success: false,
        message: 'Password reset session expired. Please start again.'
      })
    }

    if (!verifyResetToken(resetToken, otpRecord.resetTokenHash)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid password reset session'
      })
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12)

    const updatedUser = await User.findOneAndUpdate(
      {
        email,
        isActive: true
      },
      {
        $set: {
          password: hashedPassword
        }
      },
      {
        new: true,
        runValidators: true
      }
    )

    if (!updatedUser) {
      await EmailOTP.deleteOne({ _id: otpRecord._id })

      return res.status(400).json({
        success: false,
        message: 'Unable to reset password for this account'
      })
    }

    // One-time use: remove the reset session.
    await EmailOTP.deleteOne({ _id: otpRecord._id })

    return res.status(200).json({
      success: true,
      message: 'Password reset successfully. Please log in.'
    })

  } catch (error) {
    console.error('Reset password error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to reset password right now'
    })
  }
}



// LOGIN
export async function login(req, res) {
  try {
    const validation = loginSchema.safeParse(req.body)

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        errors: validation.error.flatten().fieldErrors
      })
    }

    const { email, password } = validation.data

    const user = await User.findOne({ email }).select('+password')

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      })
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: 'This account is inactive'
      })
    }

    const passwordCorrect = await bcrypt.compare(
      password,
      user.password
    )

    if (!passwordCorrect) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      })
    }

    sendToken(user, 200, res)

  } catch (error) {
    console.error('Login error:', error)

    res.status(500).json({
      success: false,
      message: 'Unable to login right now'
    })
  }
}

// LOGOUT
export function logout(req, res) {
  res.clearCookie('token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/'
  })

  res.status(200).json({
    success: true,
    message: 'Logged out successfully'
  })
}

// GET CURRENT USER
export async function getMe(req, res) {
  res.status(200).json({
    success: true,
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role
    }
  })
}


export async function getAllCustomers(req, res) {
  try {
    const page = Math.max(1, Number(req.query.page) || 1)
    const limit = Math.min(
      50,
      Math.max(1, Number(req.query.limit) || 10)
    )

    const search = req.query.search?.trim() || ''

    const filter = {
      role: 'customer'
    }

    if (search) {
      // Escape special regex characters in the search input.
      const safeSearch = search.replace(
        /[.*+?^${}()|[\]\\]/g,
        '\\$&'
      )

      filter.$or = [
        { name: { $regex: safeSearch, $options: 'i' } },
        { email: { $regex: safeSearch, $options: 'i' } }
      ]
    }

    const [customers, totalCustomers] = await Promise.all([
      User.find(filter)
        .select('name email role isActive createdAt')
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      User.countDocuments(filter)
    ])

    return res.status(200).json({
      success: true,
      customers,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(totalCustomers / limit),
        totalCustomers,
        limit
      }
    })
  } catch (error) {
    console.error('Get customers error:', error)

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch customers'
    })
  }
}

export async function getCustomerDetails(req, res) {
  try {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid customer ID'
      })
    }

    const customer = await User.findOne({
      _id: id,
      role: 'customer'
    })
      .select('name email role isActive createdAt')
      .lean()

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      })
    }

    const [orders, totalOrders, spendingResult] = await Promise.all([
      Order.find({ user: id })
        .select('_id items totalAmount orderStatus paymentStatus createdAt')
        .sort({ createdAt: -1 })
        .limit(10)
        .lean(),

      Order.countDocuments({ user: id }),

      Order.aggregate([
        {
          $match: {
            user: new mongoose.Types.ObjectId(id),
            orderStatus: { $ne: 'cancelled' }
          }
        },
        {
          $group: {
            _id: null,
            totalSpent: { $sum: '$totalAmount' }
          }
        }
      ])
    ])

    return res.status(200).json({
      success: true,
      customer,
      statistics: {
        totalOrders,
        totalSpent: spendingResult[0]?.totalSpent || 0
      },
      orders
    })
  } catch (error) {
    console.error('Get customer details error:', error)

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch customer details'
    })
  }
}


export async function updateCustomerStatus(req, res) {
  try {
    const { id } = req.params
    const { isActive } = req.body

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid customer ID'
      })
    }

    if (typeof isActive !== 'boolean') {
      return res.status(400).json({
        success: false,
        message: 'isActive must be a boolean value'
      })
    }

    const customer = await User.findOneAndUpdate(
      {
        _id: id,
        role: 'customer'
      },
      {
        $set: { isActive }
      },
      {
        new: true,
        runValidators: true
      }
    ).select('name email role isActive createdAt')

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      })
    }

    return res.status(200).json({
      success: true,
      message: `Customer account ${isActive ? 'activated' : 'deactivated'} successfully`,
      customer
    })
  } catch (error) {
    console.error('Update customer status error:', error)

    return res.status(500).json({
      success: false,
      message: 'Failed to update customer status'
    })
  }
}
