import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProductById } from '../services/productApi'
import ProductImageCarousel from '../components/ProductImageCarousel'

function ProductDetails({ products = [], loading = false, onAddToCart }) {
  const { id } = useParams()
  const [singleProduct, setSingleProduct] = useState(null)
  const [singleLoading, setSingleLoading] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [isAdded, setIsAdded] = useState(false)
  const [imgError, setImgError] = useState(false)

  // Find product by id from props if available
  const propProduct = products.find((item) => String(item.id) === String(id))

  // If not found in props and not loading list, fetch directly from backend API
  useEffect(() => {
    if (!propProduct && !loading && id) {
      let isMounted = true
      setSingleLoading(true)
      getProductById(id)
        .then((data) => {
          if (isMounted) setSingleProduct(data)
        })
        .catch((err) => {
          console.error('Failed to fetch product details:', err)
          if (isMounted) setSingleProduct(null)
        })
        .finally(() => {
          if (isMounted) setSingleLoading(false)
        })

      return () => {
        isMounted = false
      }
    }
  }, [id, propProduct, loading])

  const product = propProduct || singleProduct

  if (loading || singleLoading) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="inline-block w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-slate-600 font-medium">Loading product details...</p>
      </main>
    )
  }

  if (!product) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-3xl mx-auto mb-4">
          📦
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Product Not Found</h2>
        <p className="text-slate-500 mt-2 max-w-md mx-auto text-sm">
          The product you are looking for may have been moved or is no longer available.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block bg-slate-900 hover:bg-indigo-600 text-white font-semibold px-6 py-2.5 rounded-xl transition shadow-sm text-sm"
        >
          Return to Catalog
        </Link>
      </main>
    )
  }

  const isOutOfStock = product.stock !== undefined && product.stock <= 0
  const isLowStock = product.stock !== undefined && product.stock > 0 && product.stock <= 5

  const discountPercent =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : 0

  const savings =
    product.oldPrice && product.oldPrice > product.price
      ? product.oldPrice - product.price
      : 0

  function handleAdd() {
    if (isOutOfStock) return

    for (let i = 0; i < quantity; i++) {
      onAddToCart(product)
    }

    setIsAdded(true)
    setTimeout(() => {
      setIsAdded(false)
    }, 1500)
  }

 

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 mb-8 overflow-x-auto whitespace-nowrap">
        <Link to="/" className="hover:text-indigo-600 transition">Home</Link>
        <span>/</span>
        <a href="/#products" className="hover:text-indigo-600 transition">Shop</a>
        <span>/</span>
        <span className="text-indigo-600 font-semibold">{product.category}</span>
        <span>/</span>
        <span className="text-slate-800 font-medium truncate max-w-[200px]">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
        {/* Left: Product Image */}
        <div className="relative bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm p-4 sm:p-6">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100">
            <ProductImageCarousel
              productImages={product.images || []}
              fallbackImage={product.image}
              productName={product.name}
            />

            {discountPercent > 0 && (
              <span className="absolute top-4 left-4 bg-indigo-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                {discountPercent}% OFF
              </span>
            )}

            {isOutOfStock && (
              <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center">
                <span className="bg-white text-slate-900 px-5 py-2 rounded-full font-bold text-sm tracking-wide">
                  OUT OF STOCK
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Product Meta & Purchase Form */}
        <div className="flex flex-col">
          {/* Category & Status */}
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 font-bold text-xs uppercase tracking-wider">
              {product.category}
            </span>

            {isOutOfStock ? (
              <span className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 px-2.5 py-0.5 rounded-full">
                Out of Stock
              </span>
            ) : isLowStock ? (
              <span className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                Only {product.stock} units left
              </span>
            ) : (
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                In Stock ({product.stock ?? 10} available)
              </span>
            )}
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-3 mt-3">
            <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
              <svg className="w-4 h-4 text-amber-500 fill-amber-400" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="font-bold text-slate-800 text-xs">
                {product.rating ?? '4.8'}
              </span>
            </div>
            <span className="text-xs text-slate-400">Verified Buyer Rating</span>
          </div>

          {/* Pricing */}
          <div className="mt-6 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-black text-slate-900">
                ₹{Number(product.price).toLocaleString('en-IN')}
              </span>

              {product.oldPrice && product.oldPrice > product.price && (
                <span className="text-lg text-slate-400 line-through font-medium">
                  ₹{Number(product.oldPrice).toLocaleString('en-IN')}
                </span>
              )}
            </div>

            {savings > 0 && (
              <p className="text-xs font-semibold text-emerald-600 mt-1">
                You save ₹{savings.toLocaleString('en-IN')} ({discountPercent}% off retail)
              </p>
            )}

            <p className="text-[11px] text-slate-500 mt-2">
              Inclusive of all taxes. Free shipping on this order.
            </p>
          </div>

          {/* Description */}
          <div className="mt-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
              About This Product
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {product.description || 'Crafted with premium materials to deliver long-lasting durability and standout performance.'}
            </p>
          </div>

          {/* Quantity and Actions */}
          <div className="mt-8 pt-6 border-t border-slate-200">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              {/* Quantity */}
              <div className="flex items-center justify-between border border-slate-300 rounded-xl bg-white px-3 py-2 w-full sm:w-36">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center font-bold text-slate-700 transition"
                >
                  -
                </button>
                <span className="font-bold text-slate-900 text-sm px-2">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center font-bold text-slate-700 transition"
                >
                  +
                </button>
              </div>

              {/* Add Button */}
              <button
                onClick={handleAdd}
                disabled={isOutOfStock}
                className={`flex-1 py-3.5 px-6 rounded-xl font-bold text-sm shadow-md transition-all duration-200 flex items-center justify-center gap-2 ${isOutOfStock
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : isAdded
                      ? 'bg-indigo-600 text-white shadow-indigo-600/30'
                      : 'bg-slate-900 hover:bg-indigo-600 text-white shadow-slate-900/10'
                  }`}
              >
                {isOutOfStock ? (
                  <span>Out of Stock</span>
                ) : isAdded ? (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Added {quantity} to Cart!</span>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    <span>Add to Cart • ₹{(product.price * quantity).toLocaleString('en-IN')}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Value Props */}
          <div className="grid grid-cols-3 gap-3 mt-8 pt-6 border-t border-slate-200 text-center">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/60">
              <span className="text-xl">🚚</span>
              <p className="text-xs font-bold text-slate-800 mt-1">Free Delivery</p>
              <p className="text-[10px] text-slate-500">Across India</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/60">
              <span className="text-xl">🔒</span>
              <p className="text-xs font-bold text-slate-800 mt-1">Secure Pay</p>
              <p className="text-[10px] text-slate-500">COD Available</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/60">
              <span className="text-xl">✨</span>
              <p className="text-xs font-bold text-slate-800 mt-1">Authentic</p>
              <p className="text-[10px] text-slate-500">100% Guaranteed</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default ProductDetails