
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Register() {
  const {
    register,
    verifyRegistration,
    resendRegistration
  } = useAuth()

  const navigate = useNavigate()

  const [step, setStep] = useState('details')

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  })

  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [resending, setResending] = useState(false)
  const [countdown, setCountdown] = useState(0)

  // Resend OTP countdown
  useEffect(() => {
    if (countdown <= 0) return

    const timer = setTimeout(() => {
      setCountdown(previous => previous - 1)
    }, 1000)

    return () => clearTimeout(timer)
  }, [countdown])

  function handleChange(e) {
    const { name, value } = e.target

    setFormData(previous => ({
      ...previous,
      [name]: value
    }))
  }

  // Step 1: Request registration OTP
  async function handleRegister(e) {
    e.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)

    try {
      await register(formData)

      setStep('otp')
      setCountdown(60)
      setMessage(`A verification code has been sent to ${formData.email}.`)
    } catch (err) {
      const message = err.response?.data?.message
      const validationErrors = err.response?.data?.errors

      setError(
        message ||
        Object.values(validationErrors || {}).flat().join(', ') ||
        'Unable to send verification code.'
      )
    } finally {
      setLoading(false)
    }
  }

  // Step 2: Verify OTP
  async function handleVerifyOTP(e) {
    e.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)

    try {
      await verifyRegistration({
        email: formData.email,
        otp
      })

      navigate('/', { replace: true })
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to verify OTP. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  // Resend OTP
  async function handleResendOTP() {
    setError('')
    setMessage('')
    setResending(true)

    try {
      await resendRegistration(formData.email)

      setOtp('')
      setCountdown(60)
      setMessage('A new verification code has been sent to your email.')
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to resend verification code.'
      )
    } finally {
      setResending(false)
    }
  }

  function handleBackToDetails() {
    setStep('details')
    setOtp('')
    setError('')
    setMessage('')
  }

  return (
    <main className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-sm">

        {/* Logo */}
        <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white font-black text-xl flex items-center justify-center mx-auto mb-4 shadow-md shadow-indigo-600/30">
          S
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 text-center tracking-tight">
          {step === 'details' ? 'Create Account' : 'Verify Your Email'}
        </h1>

        <p className="text-xs sm:text-sm text-slate-500 text-center mt-1.5">
          {step === 'details'
            ? 'Join ShopEase for exclusive deals and order tracking'
            : `Enter the 6-digit verification code sent to ${formData.email}`
          }
        </p>

        {/* Error */}
        {error && (
          <div className="bg-red-50 text-red-600 p-3.5 rounded-xl mt-5 text-xs font-semibold border border-red-200 flex items-center gap-2">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* Success message */}
        {message && (
          <div className="bg-green-50 text-green-700 p-3.5 rounded-xl mt-5 text-xs font-semibold border border-green-200">
            {message}
          </div>
        )}

        {step === 'details' ? (
          <form onSubmit={handleRegister} className="mt-6 space-y-4">

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                minLength={2}
                maxLength={80}
                placeholder="e.g. Ananya Patel"
                className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 text-slate-800 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                maxLength={254}
                placeholder="name@example.com"
                className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 text-slate-800 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Password
              </label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={8}
                maxLength={72}
                placeholder="Minimum 8 characters"
                className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 text-slate-800 transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 hover:bg-indigo-600 text-white py-3.5 rounded-xl text-xs sm:text-sm font-bold shadow-md transition-all duration-200 disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Sending Verification Code...</span>
                </>
              ) : (
                <span>Continue</span>
              )}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOTP} className="mt-6 space-y-4">

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Email Verification Code
              </label>

              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                value={otp}
                onChange={(e) => {
                  setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))
                }}
                required
                pattern="[0-9]{6}"
                maxLength={6}
                placeholder="Enter 6-digit OTP"
                className="w-full text-center tracking-[0.5em] text-lg font-bold bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 text-slate-800 transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="w-full bg-slate-900 hover:bg-indigo-600 text-white py-3.5 rounded-xl text-xs sm:text-sm font-bold shadow-md transition-all duration-200 disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <span>Verify Email & Create Account</span>
              )}
            </button>

            <div className="text-center text-xs text-slate-500">
              Didn't receive the code?{' '}

              {countdown > 0 ? (
                <span className="font-semibold text-slate-400">
                  Resend in {countdown}s
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleResendOTP}
                  disabled={resending}
                  className="text-indigo-600 font-bold hover:underline disabled:opacity-50"
                >
                  {resending ? 'Sending...' : 'Resend OTP'}
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleBackToDetails}
              className="w-full text-xs font-semibold text-slate-500 hover:text-indigo-600 transition"
            >
              ← Back to registration details
            </button>
          </form>
        )}

        {step === 'details' && (
          <p className="text-center text-xs text-slate-500 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-indigo-600 font-bold hover:underline">
              Sign In
            </Link>
          </p>
        )}

      </div>
    </main>
  )
}

export default Register
