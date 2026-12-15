
import mongoose from 'mongoose'

const emailOTPSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },

    purpose: {
      type: String,
      enum: ['registration', 'password_reset'],
      required: true
    },

    otpHash: {
      type: String,
      default: null
    },

    attempts: {
      type: Number,
      default: 0
    },

    lastSentAt: {
      type: Date,
      default: Date.now
    },

    expiresAt: {
      type: Date,
      required: true
    },

    // Only used while a registration is pending.
    pendingRegistration: {
      name: String,
      passwordHash: String
    },

    // Used after a password-reset OTP has been verified.
    resetTokenHash: {
      type: String,
      default: null
    },

    verifiedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
)

// One active record per email and purpose.
emailOTPSchema.index(
  { email: 1, purpose: 1 },
  { unique: true }
)

// MongoDB automatically removes expired records.
emailOTPSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0 }
)

const EmailOTP = mongoose.model('EmailOTP', emailOTPSchema)

export default EmailOTP
