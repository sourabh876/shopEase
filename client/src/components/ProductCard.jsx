import { useState } from 'react'
import { Link } from 'react-router-dom'

function ProductCard({ product, onAddToCart }) {
  const [isAdded, setIsAdded] = useState(false)
  const [imgError, setImgError] = useState(false)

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

  function handleAdd(e) {
    e.preventDefault()
    e.stopPropagation()
    if (isOutOfStock) return

    onAddToCart(product)
    setIsAdded(true)
    setTimeout(() => {
      setIsAdded(false)
    }, 1200)
  }

  // Fallback image placeholder
  const displayImage = imgError
    ? 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600'
    : product.image

  return (
    <div className="group relative bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col h-full transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1.5">
      {/* Top Image Container */}
      <Link
        to={`/products/${product.id}`}
        className="relative block aspect-[4/3] bg-slate-100 overflow-hidden cursor-pointer"
      >
        <img
          src={displayImage}
          alt={product.name}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
        />

        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 pointer-events-none">
          {discountPercent > 0 ? (
            <span className="bg-indigo-600 text-white font-bold text-[11px] tracking-wide px-2.5 py-1 rounded-full shadow-sm">
              {discountPercent}% OFF
            </span>
          ) : (
            <span />
          )}

          {isOutOfStock ? (
            <span className="bg-red-600/95 backdrop-blur-sm text-white font-semibold text-[11px] px-2.5 py-0.5 rounded-full shadow-sm">
              Out of Stock
            </span>
          ) : isLowStock ? (
            <span className="bg-amber-500/95 backdrop-blur-sm text-white font-semibold text-[11px] px-2.5 py-0.5 rounded-full shadow-sm">
              Only {product.stock} left
            </span>
          ) : (
            <span className="bg-slate-900/70 backdrop-blur-sm text-slate-100 font-medium text-[10px] px-2 py-0.5 rounded-full">
              {product.category || 'Shop'}
            </span>
          )}
        </div>

        {/* Out of Stock Overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center">
            <span className="bg-white text-slate-900 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow">
              Sold Out
            </span>
          </div>
        )}
      </Link>

      {/* Card Content */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        {/* Category & Rating */}
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="font-semibold text-indigo-600 uppercase tracking-wider text-[11px]">
            {product.category}
          </span>

          <div className="flex items-center gap-1 bg-amber-50 border border-amber-200/60 px-2 py-0.5 rounded-md">
            <svg className="w-3 h-3 text-amber-500 fill-amber-400" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="font-bold text-slate-800 text-[11px]">
              {product.rating ?? '4.5'}
            </span>
          </div>
        </div>

        {/* Product Title */}
        <Link
          to={`/products/${product.id}`}
          className="text-slate-900 font-bold text-base hover:text-indigo-600 transition-colors line-clamp-1 mb-1.5"
          title={product.name}
        >
          {product.name}
        </Link>

        {/* Short Description */}
        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4 flex-1">
          {product.description || 'Quality product available now with quick delivery.'}
        </p>

        {/* Pricing Block */}
        <div className="pt-2 border-t border-slate-100 flex items-baseline justify-between gap-2 mb-4">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-extrabold text-slate-900">
                ₹{Number(product.price).toLocaleString('en-IN')}
              </span>

              {product.oldPrice && product.oldPrice > product.price && (
                <span className="text-xs text-slate-400 line-through font-medium">
                  ₹{Number(product.oldPrice).toLocaleString('en-IN')}
                </span>
              )}
            </div>

            {savings > 0 && (
              <p className="text-[11px] font-semibold text-emerald-600 mt-0.5">
                Save ₹{savings.toLocaleString('en-IN')}
              </p>
            )}
          </div>

          {/* Quick status */}
          <span className="text-[11px] text-slate-400 font-medium">
            {isOutOfStock ? 'Unavailable' : 'Free delivery'}
          </span>
        </div>

        {/* Quick Add To Cart Button */}
        <button
          onClick={handleAdd}
          disabled={isOutOfStock}
          className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-200 active:scale-98 ${
            isOutOfStock
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
              : isAdded
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'bg-slate-900 hover:bg-indigo-600 text-white shadow-sm hover:shadow-md hover:shadow-indigo-600/20'
          }`}
        >
          {isOutOfStock ? (
            <span>Out of Stock</span>
          ) : isAdded ? (
            <>
              <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
              <span>Added to Cart!</span>
            </>
          ) : (
            <>
              <svg className="w-4 h-4 text-slate-300 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default ProductCard