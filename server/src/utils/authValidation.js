
import { z } from 'zod'

export const registerSchema = z.object({
  name: z.string()
    .trim()
    .min(2, 'Name must contain at least 2 characters')
    .max(60, 'Name is too long'),

  email: z.string()
    .trim()
    .email('Enter a valid email address')
    .max(254)
    .transform((value) => value.toLowerCase()),

  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .max(72, 'Password is too long')
})

export const loginSchema = z.object({
  email: z.string()
    .trim()
    .email('Enter a valid email address')
    .max(254)
    .transform((value) => value.toLowerCase()),

  password: z.string()
    .min(1, 'Password is required')
    .max(72, 'Invalid password')
})



export const emailSchema = z.object({
  email: z.string()
    .trim()
    .email('Enter a valid email address')
    .max(254)
    .transform(value => value.toLowerCase())
})

export const verifyRegistrationOtpSchema = z.object({
  email: z.string()
    .trim()
    .email()
    .transform(value => value.toLowerCase()),

  otp: z.string()
    .regex(/^\d{6}$/, 'Enter a valid 6-digit OTP')
})

export const verifyResetOtpSchema = verifyRegistrationOtpSchema

export const resetPasswordSchema = z.object({
  email: z.string()
    .trim()
    .email()
    .transform(value => value.toLowerCase()),

  resetToken: z.string().min(32),

  newPassword: z.string()
    .min(8, 'Password must be at least 8 characters')
    .max(72, 'Password is too long')
})
