import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { success } from 'zod'


export async function protect(req, res, next) {

    try {
        const token = req.cookies.token

        if (!token) {
            return res.status({
                success: false,
                message: "Please login to access this resource"
            })
        }

        const decode = jwt.verify(token, process.env.JWT_SECRET)

        const user = await User.findById(decode.userId)
        console.log(user)
        if (!user || !user.isActive) {
            return res.status(401).json({
                success: false,
                message: 'Invalid or inactive account'
            })
        }

        req.user = user

        next()
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired session. Please login again.'
        })
    }

}

// Role-based authorization
export function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to access this resource'
      })
    }

    next()
  }
}