import { z } from 'zod'

export const createOrderSchema = z.object({
  items: z.array(
    z.object({
      productId: z.string().min(1),
      quantity: z.coerce.number().int().min(1).max(100)
    })
  ).min(1, 'Your cart is empty'),

  shippingAddress: z.object({
    name: z.string().trim().min(2).max(60),
    email: z.string().trim().email().max(254),
    phone: z.string().trim().min(10).max(15),
    address: z.string().trim().min(5).max(300),
    pincode: z.string().trim().min(4).max(12)
  }),

  paymentMethod: z.literal('COD')
})