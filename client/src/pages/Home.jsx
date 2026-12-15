import { useState, useMemo, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero'
import ProductList from '../components/ProductList'
import Sidebar from '../components/Sidebar'
import { useAuth } from '../context/AuthContext'

function Home({
  products = [],
  search = '',
  setSearch,
  loading = false,
  error = '',
  onAddToCart,
  cartCount = 0,
  sidebarOpen = false,
  setSidebarOpen
}) {
  const { user, logout } = useAuth()
  const location = useLocation()

  // Local filter states
  const [category, setCategory] = useState('All')
  const [priceBracket, setPriceBracket] = useState('all')
  const [customMinPrice, setCustomMinPrice] = useState('')
  const [customMaxPrice, setCustomMaxPrice] = useState('')
  const [appliedCustomPrice, setAppliedCustomPrice] = useState(null)
  const [minRating, setMinRating] = useState(0)
  const [sortBy, setSortBy] = useState('featured')
  const [inStockOnly, setInStockOnly] = useState(false)

  // Internal sidebar state if not controlled from parent
  const [localSidebarOpen, setLocalSidebarOpen] = useState(false)
  const isSidebarOpen = sidebarOpen !== undefined ? sidebarOpen : localSidebarOpen
  const setIsSidebarOpen = setSidebarOpen || setLocalSidebarOpen

  // Smooth hash scroll to #products
  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.replace('#', ''))
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [location])

  // Extract categories with counts from live backend products
  const categoryStats = useMemo(() => {
    const defaultCategories = ['Fashion', 'Electronics', 'Accessories', 'Footwear']
    const counts = {}

    // Initialize preset categories with 0
    defaultCategories.forEach((cat) => {
      counts[cat] = 0
    })

    // Count categories from actual API products
    products.forEach((p) => {
      if (p.category) {
        const cleanCat = p.category.trim()
        const matched = defaultCategories.find(
          (c) => c.toLowerCase() === cleanCat.toLowerCase()
        )
        const key = matched || cleanCat
        counts[key] = (counts[key] || 0) + 1
      }
    })

    return Object.entries(counts).map(([name, count]) => ({
      name,
      count
    }))
  }, [products])

  // Custom price input change
  function handleCustomPriceChange(type, value) {
    if (type === 'min') setCustomMinPrice(value)
    if (type === 'max') setCustomMaxPrice(value)
  }

  function handleApplyCustomPrice() {
    setAppliedCustomPrice({
      min: customMinPrice ? Number(customMinPrice) : 0,
      max: customMaxPrice ? Number(customMaxPrice) : Infinity
    })
    setPriceBracket('custom')
  }

  function handleSelectPriceBracket(bracketId) {
    setPriceBracket(bracketId)
    setAppliedCustomPrice(null)
    setCustomMinPrice('')
    setCustomMaxPrice('')
  }

  function handleResetFilters() {
    setCategory('All')
    setPriceBracket('all')
    setCustomMinPrice('')
    setCustomMaxPrice('')
    setAppliedCustomPrice(null)
    setMinRating(0)
    setSortBy('featured')
    setInStockOnly(false)
    if (setSearch) setSearch('')
  }

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Search filter
        if (search.trim()) {
          const q = search.toLowerCase().trim()
          const nameMatch = p.name?.toLowerCase().includes(q)
          const catMatch = p.category?.toLowerCase().includes(q)
          const descMatch = p.description?.toLowerCase().includes(q)
          if (!nameMatch && !catMatch && !descMatch) return false
        }

        // Category filter
        if (category !== 'All') {
          if (p.category?.toLowerCase() !== category.toLowerCase()) return false
        }

        // Price filter
        const price = Number(p.price) || 0
        if (priceBracket === 'under1000' && price >= 1000) return false
        if (priceBracket === '1000-3000' && (price < 1000 || price > 3000)) return false
        if (priceBracket === '3000-5000' && (price < 3000 || price > 5000)) return false
        if (priceBracket === 'above5000' && price <= 5000) return false
        if (priceBracket === 'custom' && appliedCustomPrice) {
          if (price < appliedCustomPrice.min || price > appliedCustomPrice.max) return false
        }

        // Rating filter
        if (minRating > 0) {
          const r = Number(p.rating) || 0
          if (r < minRating) return false
        }

        // In Stock Only
        if (inStockOnly) {
          if (p.stock !== undefined && p.stock <= 0) return false
        }

        return true
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return Number(a.price) - Number(b.price)
        if (sortBy === 'price-desc') return Number(b.price) - Number(a.price)
        if (sortBy === 'rating') return (Number(b.rating) || 0) - (Number(a.rating) || 0)
        return 0 // featured / natural order
      })
  }, [
    products,
    search,
    category,
    priceBracket,
    appliedCustomPrice,
    minRating,
    sortBy,
    inStockOnly
  ])

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      {/* Hero Banner */}
      <Hero />

      {/* Main Content Area with Sidebar and Products */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Sidebar Component */}
        <Sidebar
          categories={categoryStats}
          selectedCategory={category}
          onSelectCategory={(cat) => {
            setCategory(cat)
            setIsSidebarOpen(false)
          }}
          priceBracket={priceBracket}
          onSelectPriceBracket={(bracket) => {
            handleSelectPriceBracket(bracket)
            setIsSidebarOpen(false)
          }}
          customMinPrice={customMinPrice}
          customMaxPrice={customMaxPrice}
          onChangeCustomPrice={handleCustomPriceChange}
          onApplyCustomPrice={() => {
            handleApplyCustomPrice()
            setIsSidebarOpen(false)
          }}
          minRating={minRating}
          onSelectRating={(r) => {
            setMinRating(r)
            setIsSidebarOpen(false)
          }}
          sortBy={sortBy}
          onSelectSort={setSortBy}
          inStockOnly={inStockOnly}
          onToggleInStock={setInStockOnly}
          onResetFilters={handleResetFilters}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          user={user}
          cartCount={cartCount}
          onLogout={logout}
        />

        {/* Product List Component */}
        <ProductList
          products={filteredProducts}
          loading={loading}
          error={error}
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          priceBracket={priceBracket}
          setPriceBracket={setPriceBracket}
          minRating={minRating}
          setMinRating={setMinRating}
          inStockOnly={inStockOnly}
          setInStockOnly={setInStockOnly}
          onResetFilters={handleResetFilters}
          onAddToCart={onAddToCart}
          onOpenSidebar={() => setIsSidebarOpen(true)}
        />
      </div>
    </main>
  )
}

export default Home