import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getMyOrders, downloadInvoice } from '../services/orderApi'

function MyOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [downloadingId, setDownloadingId] = useState(null)

  useEffect(() => {
    async function fetchOrders() {
      try {
        const data = await getMyOrders()
        setOrders(data)
      } catch (err) {
        setError(
          err.response?.data?.message || 'Unable to load orders.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [])

  async function handleDownload(orderId) {
    try {
      setDownloadingId(orderId)
      await downloadInvoice(orderId)
    } catch (err) {
      console.error(err)
      alert('Unable to download invoice. Please try again.')
    } finally {
      setDownloadingId(null)
    }
  }

  if (loading) {
    return (
      <main className="max-w-5xl mx-auto px-4 py-20 text-center">
        <div className="inline-block w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-slate-600 font-medium text-sm">Loading your orders...</p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="max-w-5xl mx-auto px-4 py-16 text-center">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-red-600 text-sm max-w-md mx-auto">
          <p className="font-semibold mb-2">Error Loading Orders</p>
          <p>{error}</p>
        </div>
      </main>
    )
  }

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          My Order History
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Review past purchases, download tax invoices, and track deliveries
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-lg mx-auto shadow-sm">
          <div className="w-16 h-16 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-3xl mx-auto mb-4">
            📦
          </div>
          <h2 className="text-lg font-bold text-slate-900">
            No orders found yet
          </h2>
          <p className="text-xs text-slate-500 mt-1.5">
            You haven't placed any orders with ShopEase yet. Browse our products to find your first favorite!
          </p>
          <Link
            to="/"
            className="inline-block mt-6 bg-slate-900 hover:bg-indigo-600 text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-xl transition shadow-sm"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition"
            >
              {/* Order Header */}
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-400">Order ID:</span>
                    <span className="text-xs font-bold text-slate-800 font-mono">{order._id}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </p>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold capitalize ${
                    order.orderStatus === 'delivered'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : order.orderStatus === 'cancelled'
                        ? 'bg-red-50 text-red-700 border border-red-200'
                        : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                  }`}>
                    ● {order.orderStatus || 'Processing'}
                  </span>
                </div>
              </div>

              {/* Order Items Snapshot */}
              <div className="py-4">
                <p className="text-xs font-semibold text-slate-500 mb-2">
                  {order.items?.length || 0} item type(s)
                </p>

                <div className="flex flex-wrap gap-2">
                  {order.items?.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs">
                      {item.image && (
                        <img src={item.image} alt={item.name} className="w-8 h-8 rounded object-cover bg-slate-200" />
                      )}
                      <div>
                        <p className="font-semibold text-slate-800 truncate max-w-[150px]">{item.name}</p>
                        <p className="text-[10px] text-slate-400">Qty: {item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Footer & Actions */}
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pt-4 border-t border-slate-100">
                <div>
                  <span className="text-xs text-slate-400 block">Total Amount</span>
                  <span className="text-lg font-black text-slate-900">
                    ₹{Number(order.totalAmount).toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    to={`/order-success/${order._id}`}
                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 hover:underline transition"
                  >
                    View Details →
                  </Link>

                  <button
                    onClick={() => handleDownload(order._id)}
                    disabled={downloadingId === order._id}
                    className="text-xs font-semibold rounded-xl bg-slate-900 hover:bg-indigo-600 text-white px-4 py-2.5 transition shadow-sm disabled:opacity-50 flex items-center gap-1.5"
                  >
                    {downloadingId === order._id ? (
                      <>
                        <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Generating...</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        <span>Download Invoice</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}

export default MyOrders