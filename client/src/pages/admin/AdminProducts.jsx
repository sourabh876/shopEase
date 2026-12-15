import { useEffect, useState } from 'react'
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct
} from '../../services/productApi'

import ProductImageGalleryInput from
  '../../components/admin/ProductImageGalleryInput'

const initialForm = {
  name: '',
  description: '',
  category: '',
  price: '',
  oldPrice: '',
  stock: '',
  rating: '0'
}

function AdminProducts() {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState(initialForm)
  const [editingId, setEditingId] = useState(null)
  const [productImages, setProductImages] = useState([])
  const [galleryKey, setGalleryKey] = useState(0)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [galleryRequired, setGalleryRequired] = useState(false)

  async function fetchProducts() {
    try {
      setLoading(true)
      setError('')
      const data = await getProducts({ limit: 50 })
      setProducts(data)
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to load products'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  function resetForm() {
    setForm(initialForm)
    setEditingId(null)
    setProductImages([])
    setError('')
    setGalleryRequired(false)
    setGalleryKey(prev => prev + 1)
  }

  function handleEdit(product) {
    setEditingId(product.id)

    setForm({
      name: product.name,
      description: product.description,
      category: product.category,
      price: String(product.price),
      oldPrice: product.oldPrice ?? '',
      stock: String(product.stock),
      rating: String(product.rating ?? 0)
    })

    // Load the existing Cloudinary gallery (or fallback to legacy single image).
    const existingImages = Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : product.image
        ? [{ url: product.image, publicId: 'legacy-cover' }]
        : []

    setProductImages(existingImages)
    setGalleryRequired(existingImages.length > 0)
    setGalleryKey(prev => prev + 1)

    setMessage('')
    setError('')

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setMessage('')

    // New products must have at least one uploaded image.
    if (!editingId && productImages.length === 0) {
      setError('Please upload at least one product image before saving.')
      return
    }

    // Don't allow an existing gallery to be accidentally emptied.
    if (galleryRequired && productImages.length === 0) {
      setError('A product must have at least one gallery image.')
      return
    }

    try {
      setSaving(true)

      const productData = {
        name: form.name.trim(),
        description: form.description.trim(),
        category: form.category.trim(),
        price: Number(form.price),
        oldPrice: form.oldPrice === '' ? null : Number(form.oldPrice),
        stock: Number(form.stock),
        rating: Number(form.rating)
      }

      // Only send images when we have valid uploaded Cloudinary references.
      if (productImages.length > 0) {
        productData.images = productImages
      }

      if (editingId) {
        await updateProduct(editingId, productData)
        setMessage('Product updated successfully.')
      } else {
        await createProduct(productData)
        setMessage('Product created successfully.')
      }

      resetForm()
      await fetchProducts()

    } catch (err) {
      const validationErrors = err.response?.data?.errors

      if (validationErrors) {
        const firstError = Object.values(validationErrors).flat()[0]
        setError(firstError || 'Please check the product details.')
      } else {
        setError(
          err.response?.data?.message || 'Something went wrong.'
        )
      }
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to deactivate this product?'
    )
    if (!confirmed) return

    try {
      setError('')
      setMessage('')
      await deleteProduct(id)
      setProducts(prev => prev.filter(product => product.id !== id))
      setMessage('Product deactivated successfully.')

      if (editingId === id) {
        resetForm()
      }
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to deactivate product.'
      )
    }
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-2">
          🛡️ Admin Console
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Product & Inventory Management
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Create new product listings, adjust pricing, stock quantities, and view product inventory.
        </p>
      </div>

      {/* Status Messages */}
      {error && (
        <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 p-4 text-xs sm:text-sm text-red-700 font-semibold flex items-center gap-2">
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}

      {message && (
        <div className="mb-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-xs sm:text-sm text-emerald-700 font-semibold flex items-center gap-2">
          <span>✓</span>
          <span>{message}</span>
        </div>
      )}

      {/* Product Form Section */}
      <section className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 sm:p-8 mb-10">
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {editingId ? 'Edit Product Listing' : 'Add New Product'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {editingId ? 'Update details and save changes' : 'Fill in the information to publish a new product'}
            </p>
          </div>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-semibold text-slate-500 hover:text-indigo-600 transition"
            >
              Cancel Editing ✕
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <fieldset disabled={saving} className="space-y-4 disabled:opacity-80 transition-opacity">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Product Title
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  minLength={2}
                  maxLength={120}
                  placeholder="e.g. Vintage Leather Jacket"
                  className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 text-slate-800 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Category
                </label>
                <input
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                  placeholder="Fashion, Electronics, Accessories..."
                  className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 text-slate-800 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Sale Price (₹)
                </label>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  required
                  min="0"
                  step="0.01"
                  placeholder="2499"
                  className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 text-slate-800 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Original Price (₹ - Optional strike-through)
                </label>
                <input
                  type="number"
                  name="oldPrice"
                  value={form.oldPrice}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  placeholder="3299"
                  className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 text-slate-800 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Stock Quantity (Units)
                </label>
                <input
                  type="number"
                  name="stock"
                  value={form.stock}
                  onChange={handleChange}
                  required
                  min="0"
                  step="1"
                  placeholder="25"
                  className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 text-slate-800 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Rating (0 to 5)
                </label>
                <input
                  type="number"
                  name="rating"
                  value={form.rating}
                  onChange={handleChange}
                  min="0"
                  max="5"
                  step="0.1"
                  placeholder="4.8"
                  className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 text-slate-800 transition"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Detailed Description
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows="3"
                  maxLength={2000}
                  placeholder="Highlight key materials, features, sizing, and specifications..."
                  className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 text-slate-800 transition resize-none"
                />
              </div>
            </div>

            <ProductImageGalleryInput
              key={`${editingId || 'new'}-${galleryKey}`}
              initialImages={productImages}
              onChange={setProductImages}
              disabled={saving}
            />
          </fieldset>

          <div className="pt-3">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white font-bold text-xs sm:text-sm transition shadow-sm disabled:opacity-60 flex items-center gap-2"
            >
              {saving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>{editingId ? 'Updating Product...' : 'Saving Product...'}</span>
                </>
              ) : (
                <span>{editingId ? 'Update Product Details' : 'Save Product'}</span>
              )}
            </button>
          </div>
        </form>
      </section>

      {/* Product Inventory Table Section */}
      <section className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 sm:p-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Current Inventory
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Live products available in catalog
            </p>
          </div>
          <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
            {products.length} Products Listed
          </span>
        </div>

        {loading ? (
          <div className="py-12 text-center text-slate-500 text-xs sm:text-sm">
            <div className="inline-block w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin mb-2" />
            <p>Loading catalog items...</p>
          </div>
        ) : products.length === 0 ? (
          <p className="text-slate-500 py-12 text-center text-xs sm:text-sm">
            No products found. Add your first product using the form above.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm min-w-[650px]">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-2">Item</th>
                  <th className="py-3 px-2">Category</th>
                  <th className="py-3 px-2">Price</th>
                  <th className="py-3 px-2">Stock</th>
                  <th className="py-3 px-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3.5 px-2">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-12 h-12 rounded-xl object-cover bg-slate-100 shrink-0 border border-slate-200"
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 truncate max-w-[200px] sm:max-w-xs">{product.name}</p>
                          <p className="text-[11px] text-slate-400">Rating: ⭐ {product.rating ?? '0'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-2">
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {product.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-2 font-bold text-slate-900">
                      ₹{Number(product.price).toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-2">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${product.stock > 0
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-red-50 text-red-700'
                        }`}>
                        {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                      </span>
                    </td>
                    <td className="py-3.5 px-2 text-right">
                      <div className="flex items-center justify-end gap-3 font-semibold text-xs">
                        <button
                          onClick={() => handleEdit(product)}
                          className="text-indigo-600 hover:text-indigo-800 transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="text-red-500 hover:text-red-700 transition"
                        >
                          Deactivate
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  )
}

export default AdminProducts