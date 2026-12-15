import { Link } from 'react-router-dom'
import CartItem from '../components/CartItem'

function Cart({ cart = [], onUpdateQuantity, onRemove }) {
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Your Shopping Cart
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          {totalItems === 0
            ? 'Your cart is currently empty'
            : `Review your ${totalItems} selected ${totalItems === 1 ? 'item' : 'items'} before checkout`}
        </p>
      </div>

      {cart.length === 0 ? (
        /* Empty Cart State */
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-lg mx-auto shadow-sm">
          <div className="w-20 h-20 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-3xl mx-auto mb-4">
            🛒
          </div>
          <h2 className="text-xl font-bold text-slate-900">Your cart is empty</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            Looks like you haven't added anything to your cart yet. Explore our curated collections to find what you love!
          </p>
          <Link
            to="/"
            className="mt-6 inline-block bg-slate-900 hover:bg-indigo-600 text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-xl transition shadow-sm"
          >
            Start Shopping Now
          </Link>
        </div>
      ) : (
        /* Cart Content Grid */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onUpdateQuantity={onUpdateQuantity}
                onRemove={onRemove}
              />
            ))}

            <div className="flex justify-between items-center pt-2">
              <Link
                to="/"
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1.5"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary Sticky Card */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm sticky top-24">
            <h2 className="text-lg font-bold text-slate-900 pb-4 border-b border-slate-100">
              Order Summary
            </h2>

            <div className="space-y-3 py-4 text-xs sm:text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Items ({totalItems})</span>
                <span className="font-semibold text-slate-800">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex justify-between text-slate-600">
                <span>Delivery Charge</span>
                <span className="font-semibold text-emerald-600">FREE</span>
              </div>

              <div className="flex justify-between text-slate-600">
                <span>Applicable Taxes</span>
                <span className="text-slate-400">Included</span>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4 flex justify-between items-baseline mb-6">
              <div>
                <span className="text-sm font-bold text-slate-900 block">Total Amount</span>
                <span className="text-[11px] text-slate-400">Cash on delivery available</span>
              </div>
              <span className="text-2xl font-black text-slate-900">
                ₹{subtotal.toLocaleString('en-IN')}
              </span>
            </div>

            <Link
              to="/checkout"
              className="block w-full text-center bg-slate-900 hover:bg-indigo-600 text-white font-bold text-sm py-3.5 px-6 rounded-xl shadow-md transition-all duration-200 active:scale-98"
            >
              Proceed to Checkout →
            </Link>

            <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-slate-400">
              <span>🔒 256-Bit SSL Encrypted Checkout</span>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default Cart