import express from 'express'

import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} from '../controllers/productController.js'

import { protect, authorize } from '../middleware/authMiddleware.js'
import upload from '../middleware/imageUpload.js'
import { uploadProductImages } from '../controllers/imageController.js'

const router = express.Router()


router.post(
  '/admin/upload-images',
  protect,
  authorize('admin'),
  upload.array('images', 10),
  uploadProductImages
)


// Public routes
router.get('/', getProducts)
router.get('/:id', getProductById)

// Admin-only routes
router.post('/', protect, authorize('admin'), createProduct)
router.patch('/:id', protect, authorize('admin'), updateProduct)
router.delete('/:id', protect, authorize('admin'), deleteProduct)


export default router