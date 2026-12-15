import mongoose from 'mongoose'
import Order from '../models/Order.js'
import Product from '../models/Product.js'
import { createOrderSchema } from '../utils/orderValidation.js'

import { generateInvoicePdf } from '../services/invoiceService.js'
import { sendOrderConfirmationEmail } from '../services/emailService.js'

// Helper: restore stock if order creation fails.
async function restoreStock(reservedProducts) {
    await Promise.all(
        reservedProducts.map(item =>
            Product.updateOne(
                { _id: item.productId },
                { $inc: { stock: item.quantity } }
            )
        )
    )
}

// CREATE ORDER
export async function createOrder(req, res) {
    const reservedProducts = []

    try {
        const validation = createOrderSchema.safeParse(req.body)

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                message: 'Invalid order data',
                errors: validation.error.flatten().fieldErrors
            })
        }

        const { items, shippingAddress, paymentMethod } = validation.data

        // Validate MongoDB product IDs.
        for (const item of items) {
            if (!mongoose.isValidObjectId(item.productId)) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid product ID'
                })
            }
        }

        // Combine duplicate products in the request.
        const quantities = new Map()

        for (const item of items) {
            const currentQuantity = quantities.get(item.productId) || 0
            quantities.set(item.productId, currentQuantity + item.quantity)
        }

        const orderItems = []

        // Reserve stock and obtain trusted product information.
        for (const [productId, quantity] of quantities) {
            const product = await Product.findOneAndUpdate(
                {
                    _id: productId,
                    isActive: true,
                    stock: { $gte: quantity }
                },
                {
                    $inc: { stock: -quantity }
                },
                {
                    new: true
                }
            )

            if (!product) {
                await restoreStock(reservedProducts)
                reservedProducts.length = 0

                return res.status(409).json({
                    success: false,
                    message: 'One or more products are unavailable or out of stock'
                })
            }

            // Keep track of every successful stock reservation.
            reservedProducts.push({ productId, quantity })

            const lineTotal = Number(
                (product.price * quantity).toFixed(2)
            )

            orderItems.push({
                product: product._id,
                name: product.name,
                image: product.image,
                price: product.price,
                quantity,
                lineTotal
            })
        }

        // Calculate totals using database prices.
        const subtotal = Number(
            orderItems.reduce(
                (sum, item) => sum + item.lineTotal,
                0
            ).toFixed(2)
        )

        // Free shipping for this initial version.
        const shippingFee = 0

        const totalAmount = Number(
            (subtotal + shippingFee).toFixed(2)
        )

        const order = await Order.create({
            user: req.user._id,
            items: orderItems,
            shippingAddress,
            paymentMethod,
            subtotal,
            shippingFee,
            totalAmount
        })

        // Send email after the order is safely saved.
        let emailSent = false

        try {
            const invoiceBuffer = await generateInvoicePdf(order)

            await sendOrderConfirmationEmail(order, invoiceBuffer)

            emailSent = true

            console.log('Order confirmation email sent:', order._id)

        } catch (emailError) {
            // Email failure must not undo a successfully saved order.
            console.error(
                'Order saved, but email sending failed:',
                emailError
            )
        }

        return res.status(201).json({
            success: true,
            message: 'Order placed successfully',
            order,
            emailSent
        })


    } catch (error) {
        // If saving the order fails, restore reserved stock.
        if (reservedProducts.length > 0) {
            try {
                await restoreStock(reservedProducts)
            } catch (rollbackError) {
                console.error('Stock restoration failed:', rollbackError)
            }
        }

        console.error('Create order error:', error)

        res.status(500).json({
            success: false,
            message: 'Unable to place order'
        })
    }
}

// GET LOGGED-IN CUSTOMER ORDERS
export async function getMyOrders(req, res) {
    try {
        const orders = await Order.find({
            user: req.user._id
        }).sort({ createdAt: -1 })

        res.status(200).json({
            success: true,
            count: orders.length,
            orders
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Unable to fetch your orders'
        })
    }
}

// GET SINGLE ORDER
export async function getOrderById(req, res) {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid order ID'
            })
        }

        const order = await Order.findById(req.params.id)

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            })
        }

        const isOwner = order.user.toString() === req.user._id.toString()
        const isAdmin = req.user.role === 'admin'

        if (!isOwner && !isAdmin) {
            return res.status(403).json({
                success: false,
                message: 'You cannot access this order'
            })
        }

        res.status(200).json({
            success: true,
            order
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Unable to fetch order'
        })
    }
}

// ADMIN: GET ALL ORDERS
export async function getAllOrders(req, res) {
    try {
        const page = Math.max(1, Number(req.query.page) || 1)
        const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10))

        const [orders, total] = await Promise.all([
            Order.find()
                .populate('user', 'name email')
                .sort({ createdAt: -1 })
                .skip((page - 1) * limit)
                .limit(limit),

            Order.countDocuments()
        ])

        res.status(200).json({
            success: true,
            orders,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Unable to fetch orders'
        })
    }
}

// ADMIN: UPDATE ORDER STATUS
export async function updateOrderStatus(req, res) {
    try {
        const { status } = req.body

        const allowedStatuses = [
            'confirmed',
            'processing',
            'shipped',
            'delivered'
        ]

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid order status'
            })
        }

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid order ID'
            })
        }

        const order = await Order.findById(req.params.id)

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            })
        }

        if (['delivered', 'cancelled'].includes(order.orderStatus)) {
            return res.status(400).json({
                success: false,
                message: 'This order can no longer be updated'
            })
        }

        order.orderStatus = status
        await order.save()

        res.status(200).json({
            success: true,
            message: 'Order status updated successfully',
            order
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Unable to update order status'
        })
    }
}

export async function downloadInvoice(req, res) {
    try {
        const order = await Order.findById(req.params.id)

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            })
        }

        // Only the order owner or an admin can download it.
        const isOwner =
            order.user.toString() === req.user._id.toString()

        const isAdmin = req.user.role === 'admin'

        if (!isOwner && !isAdmin) {
            return res.status(403).json({
                success: false,
                message: 'You are not allowed to download this invoice'
            })
        }

        const invoiceBuffer = await generateInvoicePdf(order)

        res.setHeader('Content-Type', 'application/pdf')

        res.setHeader(
            'Content-Disposition',
            `attachment; filename="invoice-${order._id}.pdf"`
        )

        return res.send(invoiceBuffer)

    } catch (error) {
        console.error('Invoice download error:', error)

        return res.status(500).json({
            success: false,
            message: 'Unable to generate invoice'
        })
    }
}

export async function getAdminDashboardStats(req, res) {
  try {
    const [
      totalOrders,
      pendingOrders,
      deliveredOrders,
      cancelledOrders,
      revenueResult,
      orderValueResult,
      recentOrders
    ] = await Promise.all([
      Order.countDocuments(),

      Order.countDocuments({
        orderStatus: {
          $in: ['placed', 'confirmed', 'processing', 'shipped']
        }
      }),

      Order.countDocuments({
        orderStatus: 'delivered'
      }),

      Order.countDocuments({
        orderStatus: 'cancelled'
      }),

      // Money actually marked as paid
      Order.aggregate([
        { $match: { paymentStatus: 'paid' } },
        {
          $group: {
            _id: null,
            total: { $sum: '$totalAmount' }
          }
        }
      ]),

      // Value of orders excluding cancelled orders
      Order.aggregate([
        { $match: { orderStatus: { $ne: 'cancelled' } } },
        {
          $group: {
            _id: null,
            total: { $sum: '$totalAmount' }
          }
        }
      ]),

      Order.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select('user shippingAddress totalAmount orderStatus paymentStatus createdAt')
        .populate('user', 'name email')
    ])

    return res.status(200).json({
      success: true,
      stats: {
        totalOrders,
        pendingOrders,
        deliveredOrders,
        cancelledOrders,
        totalRevenue: revenueResult[0]?.total || 0,
        totalOrderValue: orderValueResult[0]?.total || 0
      },
      recentOrders
    })
  } catch (error) {
    console.error('Admin dashboard stats error:', error)

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard statistics'
    })
  }
}

export async function getMonthlySalesStats(req, res) {
  try {
    // Use Indian calendar months for ShopEase reporting.
    const now = new Date()
    const indiaNow = new Date(now.getTime() + 330 * 60 * 1000)

    const currentYear = indiaNow.getUTCFullYear()
    const currentMonth = indiaNow.getUTCMonth()

    // First day of the month, 11 months ago, at midnight in India.
    const startDate = new Date(
      Date.UTC(currentYear, currentMonth - 11, 1) -
      330 * 60 * 1000
    )

    const sales = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate },
          orderStatus: { $ne: 'cancelled' }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: '%Y-%m',
              date: '$createdAt',
              timezone: 'Asia/Kolkata'
            }
          },
          totalSales: { $sum: '$totalAmount' },
          totalOrders: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ])

    // Create all 12 months, including months with zero orders.
    const monthlyData = []

    for (let i = 11; i >= 0; i--) {
      const date = new Date(Date.UTC(
        currentYear,
        currentMonth - i,
        15
      ))

      const year = date.getUTCFullYear()
      const month = String(date.getUTCMonth() + 1).padStart(2, '0')
      const monthKey = `${year}-${month}`

      const monthData = sales.find(item => item._id === monthKey)

      monthlyData.push({
        month: monthKey,
        totalSales: monthData?.totalSales || 0,
        totalOrders: monthData?.totalOrders || 0
      })
    }

    return res.status(200).json({
      success: true,
      monthlyData
    })
  } catch (error) {
    console.error('Monthly sales analytics error:', error)

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch monthly sales data'
    })
  }
}

