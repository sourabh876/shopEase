
import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react'

import api from '../services/api'

import {
  loginUser,
  requestRegistrationOTP,
  verifyRegistrationOTP,
  resendRegistrationOTP
} from '../services/authApi'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Check whether a valid session already exists
  async function checkAuth() {
    try {
      const response = await api.get('/auth/me')
      setUser(response.data.user)
    } catch (error) {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  // Login
  async function login(formData) {
    const data = await loginUser(formData)
    setUser(data.user)
    return data
  }

  // Request registration OTP
  async function register(formData) {
    return await requestRegistrationOTP(formData)
  }

  // Verify registration OTP and authenticate user
  async function verifyRegistration(data) {
    const response = await verifyRegistrationOTP(data)

    setUser(response.user)

    return response
  }

  async function resendRegistration(email) {
  return await resendRegistrationOTP({ email })
}

  // Logout
  async function logout() {
    try {
      await api.post('/auth/logout')
    } finally {
      setUser(null)
    }
  }

  // Check login status when application starts
  useEffect(() => {
    checkAuth()
  }, [])

  const value = {
    user,
    loading,
    login,
    register,
    verifyRegistration,
    logout,
    checkAuth,
    resendRegistration
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}
