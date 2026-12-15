
import multer from 'multer'

const storage = multer.memoryStorage()

const allowedMimeTypes = [
  'image/jpeg',
  'image/png',
  'image/webp'
]

const upload = multer({
  storage,

  limits: {
    fileSize: 4 * 1024 * 1024, // 4 MB per image
    files: 10
  },

  fileFilter: (req, file, cb) => {
    if (!allowedMimeTypes.includes(file.mimetype)) {
      return cb(
        new Error('Only JPG, PNG and WebP images are allowed.')
      )
    }

    cb(null, true)
  }
})

export default upload
