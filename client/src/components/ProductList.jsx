import ProductCard from './ProductCard'

function ProductList({
  products = [],
  loading = false,
  error = '',
  search = '',
  setSearch,
  category = 'All',
  setCategory,
  priceBracket = 'all',
  setPriceBracket,
  minRating = 0,
  setMinRating,
  inStockOnly = false,
  setInStockOnly,
  onResetFilters,
  onAddToCart,
  onOpenSidebar
}) {
  // Count how many non-default filters are active
  let activeFilterCount = 0
  if (category !== 'All') activeFilterCount++
  if (priceBracket !== 'all') activeFilterCount++
  if (minRating > 0) activeFilterCount++
  if (inStockOnly) activeFilterCount++
  if (search.trim()) activeFilterCount++

  return (
    <section id="products" className="flex-1 min-w-0">
      {/* Top Controls Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 mb-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              {category === 'All' ? 'All Products' : `${category} Collection`}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Showing {products.length} {products.length === 1 ? 'item' : 'items'} ready to order
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Mobile / Tablet Filter Button */}
            <button
              onClick={onOpenSidebar}
              className="lg:hidden flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-indigo-600 transition shadow-sm"
              aria-label="Open filter sidebar"
            >
              <svg className="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[10px] flex items-center justify-center font-bold">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Quick in-page search input */}
            <div className="relative flex-1 sm:w-64">
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-8 py-2.5 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 text-slate-800 transition"
              />
              <svg
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Active Filter Badges */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-3.5 mt-3.5 border-t border-slate-100 text-xs">
            <span className="text-slate-400 font-medium">Active:</span>

            {category !== 'All' && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 font-medium">
                Category: {category}
                <button onClick={() => setCategory('All')} className="hover:text-indigo-900 font-bold">✕</button>
              </span>
            )}

            {priceBracket !== 'all' && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 font-medium">
                Price Filtered
                <button onClick={() => setPriceBracket('all')} className="hover:text-indigo-900 font-bold">✕</button>
              </span>
            )}

            {minRating > 0 && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 font-medium">
                {minRating}★ & above
                <button onClick={() => setMinRating(0)} className="hover:text-indigo-900 font-bold">✕</button>
              </span>
            )}

            {inStockOnly && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 font-medium">
                In Stock Only
                <button onClick={() => setInStockOnly(false)} className="hover:text-indigo-900 font-bold">✕</button>
              </span>
            )}

            {search && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 font-medium">
                "{search}"
                <button onClick={() => setSearch('')} className="hover:text-indigo-900 font-bold">✕</button>
              </span>
            )}

            <button
              onClick={onResetFilters}
              className="text-xs font-semibold text-slate-500 hover:text-indigo-600 underline ml-auto"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="bg-white rounded-2xl border border-slate-200 p-4 animate-pulse">
              <div className="aspect-[4/3] bg-slate-200 rounded-xl mb-4" />
              <div className="h-4 bg-slate-200 rounded w-1/3 mb-2" />
              <div className="h-5 bg-slate-200 rounded w-3/4 mb-2" />
              <div className="h-4 bg-slate-200 rounded w-1/2 mb-4" />
              <div className="h-10 bg-slate-200 rounded-xl" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="bg-white border border-red-200 rounded-2xl p-8 text-center text-red-600">
          <p className="font-semibold text-base mb-2">{error}</p>
          <button
            onClick={onResetFilters}
            className="mt-2 text-xs font-semibold text-indigo-600 underline"
          >
            Reset Filters
          </button>
        </div>
      ) : products.length > 0 ? (
        /* Products Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
          <div className="w-16 h-16 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-2xl mx-auto mb-4">
            🔍
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-1">
            No products match your criteria
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mb-6">
            Try loosening your filters, adjusting your price range, or clearing your search keywords.
          </p>
          <button
            onClick={onResetFilters}
            className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs sm:text-sm font-semibold shadow-sm transition"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </section>
  )
}

export default ProductList