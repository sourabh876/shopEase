
import { z } from 'zod'

const productImageSchema = z.object({
  url: z.string().url(),
  publicId: z.string().min(1)
})

const imagesSchema = z
  .array(productImageSchema)
  .min(1, 'At least one product image is required')
  .max(10, 'Maximum 10 product images are allowed')

export const productSchema = z.object({
  name: z.string().trim().min(2).max(120),

  description: z.string().trim().min(1).max(2000),

  category: z.string().trim().min(1),

  price: z.coerce.number().finite().min(0),

  oldPrice: z.coerce.number().finite().min(0).nullable().optional(),

  stock: z.coerce.number().int().min(0),

  rating: z.coerce.number().min(0).max(5).optional(),

  isActive: z.boolean().optional(),

  images: imagesSchema
})

// Image and other fields can be updated independently.
// If images are supplied, they must contain 1–10 valid entries.
export const updateProductSchema = productSchema
  .partial()
