import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar({ cartCount = 0, search = '', setSearch, onOpenSidebar }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    try {
      await logout()
      navigate('/')
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          {/* Left: Mobile Sidebar Trigger + Logo */}
          <div className="flex items-center gap-3">
            {/* Sidebar Toggle for Filter Drawer */}
            {onOpenSidebar && (
              <button
                onClick={onOpenSidebar}
                className="lg:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition focus:outline-none"
                title="Open Filters & Menu"
                aria-label="Open sidebar"
              >
                <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" />
                </svg>
              </button>
            )}

            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black text-lg shadow-md shadow-indigo-600/30 group-hover:scale-105 transition-transform">
                S
              </div>
              <span className="text-xl sm:text-2xl font-black tracking-tight text-white">
                ShopEase<span className="text-indigo-400">.</span>
              </span>
            </Link>
          </div>

          {/* Center: Global Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products, brands, categories..."
                value={search}
                onChange={(e) => setSearch && setSearch(e.target.value)}
                className="w-full bg-slate-800/90 text-slate-100 placeholder-slate-400 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition shadow-inner"
              />
              <svg
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Right: Navigation Items */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Quick Links (Desktop) */}
            <div className="hidden lg:flex items-center gap-4 text-xs font-semibold">
              <Link to="/" className="text-slate-300 hover:text-white transition">
                Home
              </Link>
              <a href="/#products" className="text-slate-300 hover:text-white transition">
                Shop
              </a>

              {user && (
                <Link to="/orders" className="text-slate-300 hover:text-white transition">
                  My Orders
                </Link>
              )}

              {user?.role === 'admin' && (
                <Link
                  to="/admin/products"
                  className="px-2.5 py-1 rounded-lg bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600 hover:text-white transition"
                >
                  Admin Portal
                </Link>
              )}
            </div>

            {/* User Account / Auth Actions */}
            <div className="hidden sm:flex items-center gap-2 text-xs font-semibold">
              {user ? (
                <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
                  <div className="flex items-center gap-2 bg-slate-800/90 py-1.5 px-3 rounded-xl border border-slate-700">
                    <div className="w-6 h-6 rounded-full bg-indigo-600 text-white text-[11px] font-bold flex items-center justify-center">
                      {user.name ? user.name.slice(0, 1).toUpperCase() : 'U'}
                    </div>
                    <span className="text-slate-200 truncate max-w-[100px]">{user.name}</span>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="p-2 text-slate-400 hover:text-red-400 transition"
                    title="Log Out"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
                  <Link
                    to="/login"
                    className="px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition"
                  >
                    Log In
                  </Link>
                  <Link
                    to="/register"
                    className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>

            {/* Shopping Cart Pill */}
            <Link
              to="/cart"
              className="relative flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-3 sm:px-3.5 py-2 rounded-xl border border-slate-700 transition group"
              aria-label="View Shopping Cart"
            >
              <svg className="w-5 h-5 text-indigo-400 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>

              <span className="hidden sm:inline text-xs font-semibold">Cart</span>

              <span className="bg-indigo-600 text-white text-[11px] font-extrabold rounded-full px-2 py-0.5 min-w-[20px] text-center shadow-sm">
                {cartCount}
              </span>
            </Link>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="sm:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition"
              aria-label="Toggle Navigation Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Search Input */}
        <div className="md:hidden pb-3 pt-1">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch && setSearch(e.target.value)}
              className="w-full bg-slate-800 text-slate-100 placeholder-slate-400 border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-xs outline-none focus:border-indigo-500"
            />
            <svg
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="sm:hidden py-4 border-t border-slate-800 space-y-3 text-xs font-semibold animate-fadeIn">
            <div className="flex flex-col gap-2">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg bg-slate-800 text-white"
              >
                Home
              </Link>
              <a
                href="#products"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300"
              >
                Browse Catalog
              </a>

              {user ? (
                <>
                  <Link
                    to="/orders"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300"
                  >
                    My Orders
                  </Link>

                  {user.role === 'admin' && (
                    <Link
                      to="/admin/products"
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-3 py-2 rounded-lg bg-indigo-600/30 text-indigo-300 border border-indigo-500/40"
                    >
                      🛡️ Admin: Manage Products
                    </Link>
                  )}

                  <div className="pt-2 border-t border-slate-800 flex items-center justify-between px-3">
                    <span className="text-slate-400">Signed in as {user.name}</span>
                    <button
                      onClick={() => {
                        handleLogout()
                        setMobileMenuOpen(false)
                      }}
                      className="text-red-400 hover:underline"
                    >
                      Logout
                    </button>
                  </div>
                </>
              ) : (
                <div className="pt-2 border-t border-slate-800 grid grid-cols-2 gap-2">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-center py-2 rounded-lg bg-slate-800 text-slate-200"
                  >
                    Log In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-center py-2 rounded-lg bg-indigo-600 text-white"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Navbar