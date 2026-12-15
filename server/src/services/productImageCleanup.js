
import cloudinary from '../config/cloudinary.js'
import Product from '../models/Product.js'

/**
 * Delete Cloudinary images only when no product references them.
 *
 * Each image must contain:
 * {
 *   url: 'https://...',
 *   publicId: 'shopease/products/...'
 * }
 */
export async function cleanupUnusedProductImages(images = []) {
  for (const image of images) {
    if (!image?.url || !image?.publicId) {
      continue
    }

    // Only allow deletion inside our product-image folder.
    if (!image.publicId.startsWith('shopease/products/')) {
      continue
    }

    try {
      // Check whether another product still uses this image.
      const isReferenced = await Product.exists({
        $or: [
          { 'images.publicId': image.publicId },
          { 'images.url': image.url },
          { image: image.url }
        ]
      })

      if (isReferenced) {
        continue
      }

      const result = await cloudinary.uploader.destroy(
        image.publicId,
        {
          resource_type: 'image',
          invalidate: true
        }
      )

      if (result.result !== 'ok' && result.result !== 'not found') {
        console.warn(
          `Cloudinary cleanup was not completed for ${image.publicId}:`,
          result.result
        )
      }
    } catch (error) {
      // Cleanup failure should not undo a successful database update.
      console.error(
        `Failed to clean up Cloudinary image ${image.publicId}:`,
        error.message
      )
    }
  }
}
