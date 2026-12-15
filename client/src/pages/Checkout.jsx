import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

function Checkout({ cart = [], onPlaceOrder }) {
  const navigate = useNavigate()

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    pincode: '',
    address: ''
  })

  const [paymentMethod, setPaymentMethod] = useState('COD')

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  async function handleSubmit(e) {
    e.preventDefault()

    try {
      setLoading(true)
      setError('')

      const order = await onPlaceOrder({
        shippingAddress: form,
        paymentMethod
      })

      navigate(`/order-success/${order._id}`)
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to place your order. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  if (cart.length === 0) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Your cart is empty</h2>
        <p className="text-slate-500 text-sm mt-2">Add items to your cart before proceeding to checkout.</p>
        <button
          onClick={() => navigate('/')}
          className="mt-6 bg-slate-900 hover:bg-indigo-600 text-white font-semibold px-6 py-2.5 rounded-xl transition text-sm"
        >
          Explore Catalog
        </button>
      </main>
    )
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Secure Checkout
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Complete your delivery and payment details to confirm your order
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-center gap-2">
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Delivery Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6"
        >
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-1">
              1. Delivery Information
            </h2>
            <p className="text-xs text-slate-500 mb-4">Where should we deliver your order?</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Full Name
                </label>
                <input
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 text-slate-800 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Email Address
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 text-slate-800 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Phone Number
                </label>
                <input
                  name="phone"
                  type="tel"
                  required
                  pattern="[0-9]{10}"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 text-slate-800 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  PIN Code
                </label>
                <input
                  name="pincode"
                  type="text"
                  required
                  pattern="[0-9]{6}"
                  value={form.pincode}
                  onChange={handleChange}
                  placeholder="6-digit postal code"
                  className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 text-slate-800 transition"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Complete Street Address
                </label>
                <textarea
                  name="address"
                  required
                  rows="3"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="House / Flat no., Apartment, Street, City, State"
                  className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 text-slate-800 resize-none transition"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <h2 className="text-lg font-bold text-slate-900 mb-1">
              2. Payment Method
            </h2>
            <p className="text-xs text-slate-500 mb-3">Choose how you want to pay</p>

            <div className="border border-indigo-200 bg-indigo-50/40 rounded-2xl p-4 flex items-center justify-between">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value="COD"
                  checked={paymentMethod === 'COD'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                />
                <div>
                  <span className="font-bold text-sm text-slate-900 block">Cash on Delivery (COD)</span>
                  <span className="text-xs text-slate-500">Pay conveniently with cash or UPI when your parcel arrives</span>
                </div>
              </label>
              <span className="text-xs font-bold text-indigo-700 bg-indigo-100 px-2.5 py-1 rounded-full">
                Zero Surcharge
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-bold text-sm py-3.5 px-6 rounded-xl shadow-md transition-all duration-200 disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Processing Order...</span>
              </>
            ) : (
              <span>Confirm & Place Order (₹{subtotal.toLocaleString('en-IN')})</span>
            )}
          </button>
        </form>

        {/* Order Summary Sidebar */}
        <aside className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm sticky top-24">
          <h2 className="text-lg font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100">
            Order Items ({totalItems})
          </h2>

          <div className="space-y-3 max-h-60 overflow-y-auto pr-1 mb-4">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded-lg bg-slate-100 shrink-0" />
                  <div className="truncate">
                    <p className="font-semibold text-slate-900 truncate">{item.name}</p>
                    <p className="text-slate-400">Qty: {item.quantity}</p>
                  </div>
                </div>
                <span className="font-bold text-slate-800 shrink-0">
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2.5 pt-3 border-t border-slate-100 text-xs text-slate-600">
            <div className="flex justify-between">
              <span>Items Subtotal</span>
              <span className="font-semibold text-slate-800">₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="font-semibold text-emerald-600">FREE</span>
            </div>
            <div className="flex justify-between text-sm font-black text-slate-900 pt-3 border-t border-slate-100">
              <span>Total Payable</span>
              <span className="text-xl font-extrabold text-indigo-600">₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </aside>
      </div>
    </main>
  )
}

export default Checkout