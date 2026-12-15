import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Menu,
  X,
  LogOut,
  Store,
  User
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const menuItems = [
  {
    name: 'Dashboard',
    path: '/admin/dashboard',
    icon: LayoutDashboard
  },
  {
    name: 'Products',
    path: '/admin/products',
    icon: Package
  },
  {
    name: 'Orders',
    path: '/admin/orders',
    icon: ShoppingBag
  },
  {
    name: 'Customers',
    path: '/admin/customers',
    icon: User
  }
]

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    try {
      if (logout) await logout()
    } finally {
      navigate('/login')
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Full-height Admin Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#192337] text-white transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Branding */}
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-6">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-white">
              ShopEase<span className="text-[#4F3BFF]">.</span>
            </h1>
            <span className="text-[10px] bg-[#4F3BFF]/20 text-[#4F3BFF] border border-[#4F3BFF]/30 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Admin
            </span>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white p-1 rounded-lg"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Administration
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#4F3BFF] text-white shadow-lg'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  <Icon size={19} />
                  {item.name}
                </NavLink>
              )
            })}
          </nav>
        </div>

        {/* Bottom actions */}
        <div className="shrink-0 border-t border-white/10 p-4">
          <button
            onClick={() => navigate('/')}
            className="mb-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-white/10 hover:text-white transition"
          >
            <Store size={19} />
            Visit Store
          </button>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-300 hover:bg-red-500/10 transition"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div className="min-h-screen lg:pl-64 flex flex-col">
        {/* Top bar (Sticky at top-0 since global Navbar is removed) */}
        <header className="sticky top-0 z-30 flex h-20 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-5 sm:px-8">
          <button
            onClick={() => setSidebarOpen(true)}
            className="rounded-lg p-2 text-[#192337] hover:bg-slate-100 lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu size={23} />
          </button>

          <div className="hidden lg:block">
            <p className="text-sm font-semibold text-[#192337]">
              Admin Panel
            </p>
            <p className="text-xs text-slate-400">
              Manage your ShopEase store & orders
            </p>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 font-semibold text-[#4F3BFF]">
              {user?.name ? user.name.slice(0, 1).toUpperCase() : 'A'}
            </div>
            <div>
              <p className="text-sm font-semibold text-[#192337]">
                {user?.name || 'Administrator'}
              </p>
              <p className="text-xs text-slate-400">Admin</p>
            </div>
          </div>
        </header>

        {/* Nested pages */}
        <main className="flex-1 p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
