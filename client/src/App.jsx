import { useState, useEffect } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation
} from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import OrderSuccess from './pages/OrderSuccess'
import Login from './pages/Login'
import Register from './pages/Register'
import ProtectedRoute from './components/ProtectedRoute'


import AdminCustomerDetails from './pages/admin/AdminCustomerDetails'
import AdminCustomers from './pages/admin/AdminCustomers'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminLayout from './pages/admin/AdminLayout'
import AdminRoute from '../src/components/admin/AdminRoute'
import AdminOrders from './pages/admin/AdminOrders'
import AdminProducts from './pages/admin/AdminProducts'
import MyOrders from './pages/MyOrders'

import { getProducts } from './services/productApi'
import { createOrder } from './services/orderApi'

function AppContent({
  products,
  productsLoading,
  productsError,
  cart,
  cartCount,
  search,
  setSearch,
  sidebarOpen,
  setSidebarOpen,
  handleAddToCart,
  handleUpdateQuantity,
  handleRemoveProduct,
  handlePlaceOrder
}) {
  const location = useLocation()
  // Check if current route is under /admin
  const isAdmin = location.pathname.startsWith('/admin')

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 antialiased selection:bg-indigo-600 selection:text-white">
      {/* Show Navbar only on customer/storefront pages */}
      {!isAdmin && (
        <Navbar
          cartCount={cartCount}
          search={search}
          setSearch={setSearch}
          onOpenSidebar={() => setSidebarOpen(true)}
        />
      )}

      {/* Dynamic Route Pages */}
      <div className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                products={products}
                search={search}
                setSearch={setSearch}
                loading={productsLoading}
                error={productsError}
                onAddToCart={handleAddToCart}
                cartCount={cartCount}
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
              />
            }
          />

          {/* Support both /products/:id and /product/:id */}
          <Route
            path="/products/:id"
            element={
              <ProductDetails
                products={products}
                loading={productsLoading}
                onAddToCart={handleAddToCart}
              />
            }
          />
          <Route
            path="/product/:id"
            element={
              <ProductDetails
                products={products}
                loading={productsLoading}
                onAddToCart={handleAddToCart}
              />
            }
          />

          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                onUpdateQuantity={handleUpdateQuantity}
                onRemove={handleRemoveProduct}
              />
            }
          />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout
                  cart={cart}
                  onPlaceOrder={handlePlaceOrder}
                />
              </ProtectedRoute>
            }
          />

          <Route
            path="/order-success/:id"
            element={
              <ProtectedRoute>
                <OrderSuccess />
              </ProtectedRoute>
            }
          />

          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <MyOrders />
              </ProtectedRoute>
            }
          />

          {/* Admin Routes (Standalone dashboard without storefront header/footer) */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }
          >
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="customers" element={<AdminCustomers />} />
            <Route path="customers/:id" element={<AdminCustomerDetails />} />
          </Route>

          {/* Redirect /categories to home anchor */}
          <Route path="/categories" element={<Navigate to="/#products" replace />} />

          {/* Catch-all fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      {/* Show Footer only on customer/storefront pages */}
      {!isAdmin && (
        <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
              {/* Brand info */}
              <div className="md:col-span-1 space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-indigo-600/30">
                    S
                  </div>
                  <span className="text-xl font-bold tracking-tight text-white">
                    ShopEase<span className="text-indigo-400">.</span>
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Your modern destination for premium styles, quality electronics, and curated accessories.
                </p>
                <div className="flex items-center gap-3 text-slate-400 text-sm pt-1">
                  <span className="hover:text-indigo-400 transition cursor-pointer">Instagram</span>
                  <span>•</span>
                  <span className="hover:text-indigo-400 transition cursor-pointer">Twitter</span>
                  <span>•</span>
                  <span className="hover:text-indigo-400 transition cursor-pointer">LinkedIn</span>
                </div>
              </div>

              {/* Quick links */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
                  Shop & Categories
                </h4>
                <ul className="space-y-2 text-xs">
                  <li><a href="/#products" className="hover:text-indigo-400 transition">Fashion Collection</a></li>
                  <li><a href="/#products" className="hover:text-indigo-400 transition">Electronics & Gadgets</a></li>
                  <li><a href="/#products" className="hover:text-indigo-400 transition">Everyday Accessories</a></li>
                  <li><a href="/#products" className="hover:text-indigo-400 transition">Footwear & More</a></li>
                </ul>
              </div>

              {/* Customer Service */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
                  Customer Care
                </h4>
                <ul className="space-y-2 text-xs">
                  <li><span className="hover:text-indigo-400 transition cursor-pointer">Order Tracking</span></li>
                  <li><span className="hover:text-indigo-400 transition cursor-pointer">Shipping & Returns</span></li>
                  <li><span className="hover:text-indigo-400 transition cursor-pointer">Help & FAQs</span></li>
                  <li><span className="hover:text-indigo-400 transition cursor-pointer">Contact Support</span></li>
                </ul>
              </div>

              {/* Trust Badge */}
              <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4">
                <span className="text-indigo-400 font-bold text-xs uppercase tracking-wider block mb-1">
                  ★ Safe & Verified
                </span>
                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                  100% authentic merchandise with verified buyer ratings and cash on delivery security.
                </p>
                <div className="text-[11px] text-slate-400">
                  Customer Hotline: <span className="text-slate-200 font-semibold">+91 1800-SHOPEASE</span>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
              <p>© 2026 ShopEase Inc. All rights reserved.</p>
              <div className="flex gap-4 text-slate-500">
                <span className="hover:text-slate-300 transition cursor-pointer">Privacy Policy</span>
                <span>•</span>
                <span className="hover:text-slate-300 transition cursor-pointer">Terms of Service</span>
                <span>•</span>
                <span className="hover:text-slate-300 transition cursor-pointer">Security</span>
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  )
}

function App() {
  const [products, setProducts] = useState([])
  const [productsLoading, setProductsLoading] = useState(true)
  const [productsError, setProductsError] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // In-memory cart state (NOT stored in localStorage)
  const [cart, setCart] = useState([])
  const [search, setSearch] = useState('')

  

  // Handle place order
  async function handlePlaceOrder({ shippingAddress, paymentMethod }) {
    const orderData = {
      items: cart.map(item => ({
        productId: item.id,
        quantity: item.quantity
      })),
      shippingAddress,
      paymentMethod
    }

    const order = await createOrder(orderData)
    // Clear cart in memory after successful order placement
    setCart([])
    return order
  }

  // Add product to cart (in-memory)
  function handleAddToCart(product) {
    setCart((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => String(item.id) === String(product.id)
      )

      if (existingProduct) {
        return previousCart.map((item) =>
          String(item.id) === String(product.id)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [
        ...previousCart,
        { ...product, quantity: 1 }
      ]
    })
  }

  // Increase or decrease quantity
  function handleUpdateQuantity(id, change) {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          String(item.id) === String(id)
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  // Remove product from cart
  function handleRemoveProduct(id) {
    setCart((previousCart) =>
      previousCart.filter((item) => String(item.id) !== String(id))
    )
  }

  // Calculate total quantity in cart
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  // Fetch live products from backend API (no static data files used)
  useEffect(() => {
    async function fetchProducts() {
      try {
        setProductsLoading(true)
        setProductsError('')

        const data = await getProducts({ limit: 50 })
        setProducts(Array.isArray(data) ? data : [])
      } catch (error) {
        console.error('API fetch failed:', error)
        setProducts([])
        setProductsError(
          error.response?.data?.message || 'Unable to load products from server'
        )
      } finally {
        setProductsLoading(false)
      }
    }

    fetchProducts()
  }, [])

  return (
    <BrowserRouter>
      <AppContent
        products={products}
        productsLoading={productsLoading}
        productsError={productsError}
        cart={cart}
        cartCount={cartCount}
        search={search}
        setSearch={setSearch}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        handleAddToCart={handleAddToCart}
        handleUpdateQuantity={handleUpdateQuantity}
        handleRemoveProduct={handleRemoveProduct}
        handlePlaceOrder={handlePlaceOrder}
      />
    </BrowserRouter>
  )
}

export default App
