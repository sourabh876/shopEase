
import { fileTypeFromBuffer } from 'file-type'
import cloudinary from '../config/cloudinary.js'

const allowedTypes = [
  'image/jpeg',
  'image/png',
  'image/webp'
]

function uploadToCloudinary(buffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'shopease/products',
        resource_type: 'image'
      },
      (error, result) => {
        if (error) return reject(error)
        resolve(result)
      }
    )

    stream.end(buffer)
  })
}

export async function uploadProductImages(req, res) {
  const uploadedAssets = []

  try {
    const files = req.files || []

    if (files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please select at least one image.'
      })
    }

    // Verify the real file type before uploading.
    for (const file of files) {
      const detectedType = await fileTypeFromBuffer(file.buffer)

      if (
        !detectedType ||
        !allowedTypes.includes(detectedType.mime)
      ) {
        return res.status(400).json({
          success: false,
          message: 'One or more files are not valid JPG, PNG or WebP images.'
        })
      }
    }

    // Upload sequentially to avoid creating too many simultaneous uploads.
    for (const file of files) {
      const result = await uploadToCloudinary(file.buffer)

      uploadedAssets.push({
        url: result.secure_url,
        publicId: result.public_id,
        width: result.width,
        height: result.height,
        format: result.format,
        bytes: result.bytes
      })
    }

    return res.status(201).json({
      success: true,
      message: 'Product images uploaded successfully.',
      images: uploadedAssets
    })
  } catch (error) {
    console.error('Product image upload error:', error)

    // Clean up any images uploaded before a later upload failed.
    await Promise.allSettled(
      uploadedAssets.map(image =>
        cloudinary.uploader.destroy(image.publicId)
      )
    )

    return res.status(500).json({
      success: false,
      message: 'Failed to upload product images.'
    })
  }
}

