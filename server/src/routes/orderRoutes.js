import express from 'express'

import {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  downloadInvoice,
  getAdminDashboardStats,
  getMonthlySalesStats
} from '../controllers/orderController.js'

import {
  protect,
  authorize
} from '../middleware/authMiddleware.js'

const router = express.Router()

// Customer routes
router.post('/', protect, createOrder)
router.get('/my-orders', protect, getMyOrders)

router.get(
  '/admin/dashboard-stats',
  protect,
  authorize('admin'),
  getAdminDashboardStats
)

router.get(
  '/admin/monthly-sales',
  protect,
  authorize('admin'),
  getMonthlySalesStats
)

//download the invoice
router.get('/:id/invoice',protect,downloadInvoice)

router.get('/admin/all', protect, authorize('admin'), getAllOrders)

router.get('/:id', protect, getOrderById)



router.patch(
  '/admin/:id/status',
  protect,
  authorize('admin'),
  updateOrderStatus
)




export default router