
import {
  randomInt,
  randomBytes,
  createHmac,
  createHash,
  timingSafeEqual
} from 'crypto'

const OTP_EXPIRY_MS = 5 * 60 * 1000
const RESET_TOKEN_EXPIRY_MS = 10 * 60 * 1000

export function generateOTP() {
  return randomInt(100000, 1000000).toString()
}

export function hashOTP(otp) {
  const secret = process.env.OTP_HASH_SECRET

  if (!secret) {
    throw new Error('OTP_HASH_SECRET is not configured')
  }

  return createHmac('sha256', secret)
    .update(otp)
    .digest('hex')
}

export function verifyOTP(otp, storedHash) {
  if (!storedHash) return false

  const submittedHash = Buffer.from(hashOTP(otp), 'hex')
  const savedHash = Buffer.from(storedHash, 'hex')

  return (
    submittedHash.length === savedHash.length &&
    timingSafeEqual(submittedHash, savedHash)
  )
}

export function generateResetToken() {
  return randomBytes(32).toString('hex')
}

export function hashResetToken(token) {
  return createHash('sha256')
    .update(token)
    .digest('hex')
}

export function verifyResetToken(token, storedHash) {
  if (!storedHash) return false

  const submittedHash = Buffer.from(hashResetToken(token), 'hex')
  const savedHash = Buffer.from(storedHash, 'hex')

  return (
    submittedHash.length === savedHash.length &&
    timingSafeEqual(submittedHash, savedHash)
  )
}

export function getOTPExpiry() {
  return new Date(Date.now() + OTP_EXPIRY_MS)
}

export function getResetTokenExpiry() {
  return new Date(Date.now() + RESET_TOKEN_EXPIRY_MS)
}

export const OTP_RESEND_COOLDOWN_MS = 60 * 1000
export const MAX_OTP_ATTEMPTS = 5
