const CLOUDINARY_FOLDER = 'shopease/products/'

export function validateProductImages(images) {
  if (!Array.isArray(images)) {
    return false
  }

  if (images.length < 1 || images.length > 10) {
    return false
  }

  return images.every(image => {
    return (
      image &&
      typeof image.url === 'string' &&
      typeof image.publicId === 'string' &&
      image.publicId.startsWith(CLOUDINARY_FOLDER) &&
      image.url.startsWith('https://res.cloudinary.com/')
    )
  })
}