import mongoose from 'mongoose'
import Product from '../models/Product.js'
import {
  productSchema,
  updateProductSchema
} from '../utils/productValidation.js'

import { validateProductImages } from '../utils/productImageValidation.js'
import { cleanupUnusedProductImages } from '../services/productImageCleanup.js'


// GET ALL PRODUCTS
export async function getProducts(req, res) {
  try {
    const {
      search,
      category,
      page = 1,
      limit = 12
    } = req.query

    const currentPage = Math.max(1, Number(page) || 1)
    const perPage = Math.min(50, Math.max(1, Number(limit) || 12))

    const filter = { isActive: true }

    if (category) {
      filter.category = category
    }

    if (search) {
      filter.name = {
        $regex: search,
        $options: 'i'
      }
    }

    const [products, total] = await Promise.all([
      Product.find(filter)
        .sort({ createdAt: -1 })
        .skip((currentPage - 1) * perPage)
        .limit(perPage),

      Product.countDocuments(filter)
    ])

    res.status(200).json({
      success: true,
      products,
      pagination: {
        total,
        page: currentPage,
        limit: perPage,
        totalPages: Math.ceil(total / perPage)
      }
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch products'
    })
  }
}

// GET SINGLE PRODUCT
export async function getProductById(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID'
      })
    }

    const product = await Product.findOne({
      _id: req.params.id,
      isActive: true
    })

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      })
    }

    res.status(200).json({
      success: true,
      product
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch product'
    })
  }
}

// CREATE PRODUCT


export async function createProduct(req, res) {
  try {
    const validation = productSchema.safeParse(req.body)

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product data',
        errors: validation.error.flatten().fieldErrors
      })
    }

    const { images, ...productData } = validation.data

    if (!validateProductImages(images)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide between 1 and 10 valid product images.'
      })
    }

    let product

    try {
      product = await Product.create({
        ...productData,
        images,
        image: images[0].url
      })
    } catch (error) {
      // If MongoDB fails, clean up uploaded images that aren't referenced.
      await cleanupUnusedProductImages(images)
      throw error
    }

    return res.status(201).json({
      success: true,
      message: 'Product created successfully',
      product
    })

  } catch (error) {
    console.error('Create product error:', error)

    return res.status(500).json({
      success: false,
      message: 'Failed to create product'
    })
  }
}



// UPDATE PRODUCT


export async function updateProduct(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID'
      })
    }

    const validation = updateProductSchema.safeParse(req.body)

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product data',
        errors: validation.error.flatten().fieldErrors
      })
    }

    const updateData = { ...validation.data }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Provide at least one field to update'
      })
    }

    // Validate new gallery if the request includes images.
    if (updateData.images !== undefined) {
      if (!validateProductImages(updateData.images)) {
        return res.status(400).json({
          success: false,
          message: 'Please provide between 1 and 10 valid product images.'
        })
      }

      // Keep the cover image synchronized with the gallery.
      updateData.image = updateData.images[0].url
    }

    // Fetch the existing product before changing it.
    const existingProduct = await Product.findById(req.params.id)

    if (!existingProduct) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      })
    }

    const previousImages = existingProduct.images.map((image) => ({
      url: image.url,
      publicId: image.publicId
    }))

    // Correct Mongoose syntax: filter, update, options.
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      {
        new: true,
        runValidators: true
      }
    )

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      })
    }

    // Only clean up images when a new gallery was submitted.
    if (updateData.images !== undefined) {
      const currentPublicIds = new Set(
        updateData.images.map((image) => image.publicId)
      )

      const removedImages = previousImages.filter(
        (image) => !currentPublicIds.has(image.publicId)
      )

      await cleanupUnusedProductImages(removedImages)
    }

    return res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      product
    })

  } catch (error) {
    console.error('Update product error:', error)

    return res.status(500).json({
      success: false,
      message: 'Failed to update product'
    })
  }
}



// DELETE PRODUCT
export async function deleteProduct(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID'
      })
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    )

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Product removed successfully'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to remove product'
    })
  }
}