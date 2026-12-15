import { Link } from 'react-router-dom'

function Sidebar({
  categories = [],
  selectedCategory = 'All',
  onSelectCategory,
  priceBracket = 'all',
  onSelectPriceBracket,
  customMinPrice = '',
  customMaxPrice = '',
  onChangeCustomPrice,
  onApplyCustomPrice,
  minRating = 0,
  onSelectRating,
  sortBy = 'featured',
  onSelectSort,
  inStockOnly = false,
  onToggleInStock,
  onResetFilters,
  isOpen = false,
  onClose,
  user = null,
  cartCount = 0,
  onLogout
}) {
  const priceBrackets = [
    { id: 'all', label: 'All Prices' },
    { id: 'under1000', label: 'Under ₹1,000' },
    { id: '1000-3000', label: '₹1,000 - ₹3,000' },
    { id: '3000-5000', label: '₹3,000 - ₹5,000' },
    { id: 'above5000', label: 'Above ₹5,000' }
  ]

  const sortOptions = [
    { id: 'featured', label: 'Featured' },
    { id: 'price-asc', label: 'Price: Low to High' },
    { id: 'price-desc', label: 'Price: High to Low' },
    { id: 'rating', label: 'Customer Rating' }
  ]

  const ratingOptions = [
    { value: 0, label: 'All Ratings' },
    { value: 4, label: '4★ & above' },
    { value: 3, label: '3★ & above' }
  ]

  const content = (
    <div className="flex flex-col h-full min-h-0 bg-white text-slate-800">
      {/* Sidebar Header (Fixed at top) */}
      <div className="shrink-0 p-4 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
          </div>
          <div>
            <h2 className="font-bold text-sm tracking-wide uppercase text-slate-100">Explorer & Filters</h2>
            <p className="text-[11px] text-slate-400">Discover & Manage</p>
          </div>
        </div>

        {/* Mobile close button */}
        <button
          onClick={onClose}
          className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
          aria-label="Close sidebar"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Middle Scrollable Section (Smooth scrollable flex child) */}
      <div className="flex-1 min-h-0 overflow-y-auto divide-y divide-slate-100 p-4 space-y-5">
        {/* User Account / Navigation Card */}
        <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/80">
          {user ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-900 text-indigo-400 font-bold flex items-center justify-center text-sm shadow-sm ring-2 ring-indigo-500/20">
                  {user.name ? user.name.slice(0, 2).toUpperCase() : 'U'}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-slate-900 truncate">{user.name}</p>
                  <p className="text-xs text-slate-500 truncate">{user.email}</p>
                  <span className={`inline-block mt-0.5 text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    user.role === 'admin'
                      ? 'bg-indigo-100 text-indigo-700 border border-indigo-200'
                      : 'bg-slate-200 text-slate-700'
                  }`}>
                    {user.role === 'admin' ? '🛡️ Admin Account' : '🛍️ Customer'}
                  </span>
                </div>
              </div>

              {/* Navigation Links for User */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 text-xs font-medium">
                <Link
                  to="/orders"
                  onClick={onClose}
                  className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-indigo-500 hover:text-indigo-600 transition"
                >
                  <svg className="w-3.5 h-3.5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  My Orders
                </Link>

                <Link
                  to="/cart"
                  onClick={onClose}
                  className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-indigo-500 hover:text-indigo-600 transition relative"
                >
                  <svg className="w-3.5 h-3.5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  Cart ({cartCount})
                </Link>
              </div>

              {/* ADMIN OPTIONS */}
              {user.role === 'admin' && (
                <div className="pt-2">
                  <div className="bg-indigo-50/70 border border-indigo-200/80 rounded-lg p-2.5">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] font-bold text-indigo-900 uppercase tracking-wider flex items-center gap-1">
                        <span>⚡</span> Admin Controls
                      </span>
                      <span className="text-[10px] bg-indigo-600 text-white font-semibold px-1.5 py-0.2 rounded">
                        Admin
                      </span>
                    </div>
                    <Link
                      to="/admin/products"
                      onClick={onClose}
                      className="block w-full text-center py-1.5 px-3 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm transition"
                    >
                      Manage Products & Stock
                    </Link>
                  </div>
                </div>
              )}

              <button
                onClick={() => {
                  if (onLogout) onLogout()
                  if (onClose) onClose()
                }}
                className="w-full text-center text-xs text-slate-500 hover:text-red-600 transition pt-1"
              >
                Sign out of account
              </button>
            </div>
          ) : (
            <div className="space-y-3 text-center py-1">
              <p className="text-xs text-slate-600">Sign in to access your orders, saved items, and personalized deals.</p>
              <div className="flex gap-2">
                <Link
                  to="/login"
                  onClick={onClose}
                  className="flex-1 py-2 px-3 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-indigo-600 transition shadow-sm text-center"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  onClick={onClose}
                  className="flex-1 py-2 px-3 text-xs font-semibold rounded-lg bg-white border border-slate-300 text-slate-700 hover:border-indigo-600 hover:text-indigo-600 transition text-center"
                >
                  Register
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Filter Controls */}
        <div className="pt-3">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Filter Products
            </span>
            <button
              onClick={onResetFilters}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:underline transition"
            >
              Reset All
            </button>
          </div>

          {/* Sort By Filter */}
          <div className="space-y-1.5 mb-5">
            <label className="block text-xs font-medium text-slate-600">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => onSelectSort(e.target.value)}
              className="w-full text-xs font-medium bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 text-slate-800"
            >
              {sortOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Categories List */}
          <div className="space-y-2 mb-5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-slate-600">Categories</label>
              <span className="text-[11px] text-slate-400">{categories.length} total</span>
            </div>

            <div className="flex flex-col gap-1 pr-1">
              <button
                type="button"
                onClick={() => onSelectCategory('All')}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition flex items-center justify-between ${
                  selectedCategory === 'All'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
                }`}
              >
                <span>All Categories</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  selectedCategory === 'All' ? 'bg-indigo-800 text-white' : 'bg-slate-200 text-slate-600'
                }`}>
                  ★
                </span>
              </button>

              {categories.map((cat) => {
                const isSelected = selectedCategory.toLowerCase() === cat.name.toLowerCase()
                return (
                  <button
                    key={cat.name}
                    type="button"
                    onClick={() => onSelectCategory(cat.name)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition flex items-center justify-between ${
                      isSelected
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    <span className="truncate">{cat.name}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      isSelected ? 'bg-indigo-800 text-white' : 'bg-slate-200 text-slate-600'
                    }`}>
                      {cat.count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Price Range Brackets */}
          <div className="space-y-2 mb-5">
            <label className="text-xs font-medium text-slate-600">Price Range</label>
            <div className="grid grid-cols-1 gap-1.5">
              {priceBrackets.map((bracket) => (
                <button
                  key={bracket.id}
                  type="button"
                  onClick={() => onSelectPriceBracket(bracket.id)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center justify-between ${
                    priceBracket === bracket.id
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-transparent'
                  }`}
                >
                  <span>{bracket.label}</span>
                  {priceBracket === bracket.id && (
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                  )}
                </button>
              ))}
            </div>

            {/* Custom Min / Max Price */}
            <div className="pt-2">
              <span className="text-[11px] text-slate-500 font-medium block mb-1.5">Custom Price (₹)</span>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={customMinPrice}
                  onChange={(e) => onChangeCustomPrice('min', e.target.value)}
                  className="w-1/2 text-xs bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 outline-none focus:border-indigo-600"
                />
                <span className="text-slate-400 text-xs">-</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={customMaxPrice}
                  onChange={(e) => onChangeCustomPrice('max', e.target.value)}
                  className="w-1/2 text-xs bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 outline-none focus:border-indigo-600"
                />
              </div>
              {(customMinPrice || customMaxPrice) && (
                <button
                  onClick={onApplyCustomPrice}
                  className="w-full mt-2 py-1 text-xs font-semibold rounded bg-indigo-600 hover:bg-indigo-700 text-white transition"
                >
                  Apply Custom Range
                </button>
              )}
            </div>
          </div>

          {/* Rating Filter */}
          <div className="space-y-2 mb-5">
            <label className="text-xs font-medium text-slate-600">Customer Rating</label>
            <div className="flex flex-col gap-1.5">
              {ratingOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onSelectRating(opt.value)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center justify-between ${
                    minRating === opt.value
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {opt.value > 0 ? (
                      <>
                        <span className="text-amber-400">★</span>
                        <span>{opt.label}</span>
                      </>
                    ) : (
                      <span>{opt.label}</span>
                    )}
                  </span>
                  {minRating === opt.value && <span>✓</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Stock Availability */}
          <div className="pt-2">
            <label className="flex items-center gap-2.5 p-2 rounded-lg bg-slate-50 border border-slate-200 cursor-pointer hover:bg-slate-100 transition">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => onToggleInStock(e.target.checked)}
                className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300"
              />
              <span className="text-xs font-medium text-slate-800">
                In Stock Only
              </span>
            </label>
          </div>
        </div>
      </div>

      {/* Footer info in sidebar (Fixed at bottom) */}
      <div className="shrink-0 p-3 border-t border-slate-100 text-center bg-slate-50">
        <p className="text-[10px] text-slate-400 font-medium">
          ShopEase • Quality Guaranteed
        </p>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Sticky Sidebar (Strict height + internal flex scroll) */}
      <aside className="hidden lg:block w-72 shrink-0">
        <div className="sticky top-24 rounded-2xl border border-slate-200/90 shadow-sm bg-white h-[calc(100vh-7rem)] flex flex-col overflow-hidden">
          {content}
        </div>
      </aside>

      {/* Mobile Drawer Backdrop & Sidebar */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop overlay */}
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={onClose}
          />

          {/* Drawer content */}
          <div className="relative w-80 max-w-[85vw] h-full shadow-2xl z-10 flex flex-col bg-white">
            {content}
          </div>
        </div>
      )}
    </>
  )
}

export default Sidebar