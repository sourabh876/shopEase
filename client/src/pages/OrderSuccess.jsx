import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getOrderById, downloadInvoice } from '../services/orderApi'

function OrderSuccess() {
  const { id } = useParams()

  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [downloading, setDownloading] = useState(false)

  async function handleDownloadInvoice() {
    try {
      setDownloading(true)
      await downloadInvoice(id)
    } catch (err) {
      console.error(err)
      alert('Unable to download invoice. Please try again.')
    } finally {
      setDownloading(false)
    }
  }

  useEffect(() => {
    async function fetchOrder() {
      try {
        const data = await getOrderById(id)
        setOrder(data)
      } catch (err) {
        setError(
          err.response?.data?.message || 'Unable to load order details.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchOrder()
  }, [id])

  if (loading) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="inline-block w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-slate-600 text-sm font-medium">Fetching your order confirmation...</p>
      </main>
    )
  }

  if (error || !order) {
    return (
      <main className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="bg-red-50 border border-red-200 rounded-3xl p-8 text-red-600">
          <p className="font-bold text-base mb-2">Order Not Found</p>
          <p className="text-xs text-red-500 mb-6">{error || 'Could not locate the requested order.'}</p>
          <Link
            to="/"
            className="inline-block bg-slate-900 hover:bg-indigo-600 text-white text-xs font-semibold px-6 py-2.5 rounded-xl transition shadow-sm"
          >
            Back to Home
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10">
        {/* Success Header */}
        <div className="text-center pb-8 border-b border-slate-100">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-3xl mx-auto mb-4 shadow-sm">
            ✓
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Order Confirmed!
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-sm mx-auto">
            Thank you for shopping with ShopEase. A confirmation email and invoice have been generated.
          </p>
        </div>

        {/* Order Details Metadata */}
        <div className="my-6 bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200/80 text-xs sm:text-sm space-y-3">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
            <span className="text-slate-500 font-medium">Order ID</span>
            <span className="font-mono font-bold text-slate-900 break-all">{order._id}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-slate-500 font-medium">Order Status</span>
            <span className="font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-full capitalize text-xs">
              {order.orderStatus}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-slate-500 font-medium">Payment Mode</span>
            <span className="font-semibold text-slate-800">Cash on Delivery</span>
          </div>
        </div>

        {/* Order Items */}
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3">
          Purchased Items
        </h2>

        <div className="space-y-3 mb-6 divide-y divide-slate-100">
          {order.items?.map((item, idx) => (
            <div key={`${item.product}-${idx}`} className="flex items-center gap-4 pt-3 first:pt-0">
              <img
                src={item.image}
                alt={item.name}
                className="w-14 h-14 object-cover rounded-xl bg-slate-100 shrink-0"
              />

              <div className="flex-1 min-w-0">
                <p className="font-bold text-slate-900 text-xs sm:text-sm truncate">{item.name}</p>
                <p className="text-xs text-slate-400 mt-0.5">Quantity: {item.quantity}</p>
              </div>

              <p className="font-bold text-slate-900 text-sm">
                ₹{Number(item.lineTotal).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        {/* Financial Breakdown */}
        <div className="border-t border-slate-200 pt-4 space-y-2 text-xs sm:text-sm text-slate-600">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="font-semibold text-slate-800">₹{Number(order.subtotal).toFixed(2)}</span>
          </div>

          <div className="flex justify-between">
            <span>Shipping Charge</span>
            <span className="font-semibold text-emerald-600">FREE</span>
          </div>

          <div className="flex justify-between text-base sm:text-lg font-black text-slate-900 pt-3 border-t border-slate-100">
            <span>Total Amount</span>
            <span className="text-indigo-600">₹{Number(order.totalAmount).toFixed(2)}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleDownloadInvoice}
            disabled={downloading}
            className="flex-1 py-3 px-5 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs sm:text-sm font-semibold transition shadow-sm disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {downloading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Downloading Invoice...</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                <span>Download Invoice PDF</span>
              </>
            )}
          </button>

          <Link
            to="/orders"
            className="flex-1 flex items-center justify-center text-center py-3 px-5 rounded-xl border border-slate-300 hover:border-indigo-600 hover:text-indigo-600 text-slate-700 text-xs sm:text-sm font-semibold transition"
          >
            View All Orders
          </Link>

          <Link
            to="/"
            className="flex-1 flex items-center justify-center text-center py-3 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-semibold transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  )
}

export default OrderSuccess