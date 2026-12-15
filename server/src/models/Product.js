import mongoose from 'mongoose'

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      minlength: 2,
      maxlength: 120
    },

    description: {
      type: String,
      required: [true, 'Product description is required'],
      trim: true,
      maxlength: 2000
    },

    category: {
      type: String,
      required: [true, 'Product category is required'],
      trim: true
    },

    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: 0
    },

    oldPrice: {
      type: Number,
      min: 0,
      default: null
    },

    image: {
      type: String,
      required: [true, 'Product image is required'],
      trim: true
    },

    images: {
      type: [
        {
          url: {
            type: String,
            required: true
          },
          publicId: {
            type: String,
            required: true
          }
        }
      ],
      default: [],
      validate: {
        validator: function (images) {
          return images.length <= 10
        },
        message: 'A product can have a maximum of 10 images.'
      }
    },

    stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0
    },

    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
)

const Product = mongoose.model('Product', productSchema)

export default Product