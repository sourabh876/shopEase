
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getCustomerDetails } from '../../services/authApi'

function formatDate(date) {
  if (!date) return '—'

  return new Date(date).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  })
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount || 0)
}

function getStatusStyle(status) {
  const styles = {
    placed: 'bg-blue-50 text-blue-700',
    confirmed: 'bg-indigo-50 text-indigo-700',
    processing: 'bg-yellow-50 text-yellow-700',
    shipped: 'bg-purple-50 text-purple-700',
    delivered: 'bg-green-50 text-green-700',
    cancelled: 'bg-red-50 text-red-600'
  }

  return styles[status] || 'bg-gray-100 text-gray-600'
}

function AdminCustomerDetails() {
  const { id } = useParams()

  const [customer, setCustomer] = useState(null)
  const [statistics, setStatistics] = useState({
    totalOrders: 0,
    totalSpent: 0
  })
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchDetails() {
      try {
        setLoading(true)
        setError('')

        const data = await getCustomerDetails(id)

        setCustomer(data.customer)
        setStatistics(data.statistics)
        setOrders(data.orders || [])
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load customer details.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchDetails()
  }, [id])

  if (loading) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center text-gray-500">
        Loading customer details...
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-4">
        <Link
          to="/admin/customers"
          className="text-sm font-medium text-[#4F3BFF] hover:underline"
        >
          ← Back to Customers
        </Link>

        <div className="rounded-xl bg-red-50 p-5 text-sm text-red-600">
          {error}
        </div>
      </div>
    )
  }

  if (!customer) return null

  return (
    <div className="space-y-6">

      {/* Back link and heading */}
      <div>
        <Link
          to="/admin/customers"
          className="text-sm font-medium text-[#4F3BFF] hover:underline"
        >
          ← Back to Customers
        </Link>

        <h1 className="mt-3 text-2xl font-bold text-[#192337]">
          Customer Details
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          View customer information and order history.
        </p>
      </div>

      {/* Customer information */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#192337]">
              {customer.name}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {customer.email}
            </p>

            <p className="mt-2 text-xs text-gray-400">
              Customer since {formatDate(customer.createdAt)}
            </p>
          </div>

          <span
            className={`w-fit rounded-full px-3 py-1.5 text-xs font-semibold ${
              customer.isActive
                ? 'bg-green-50 text-green-700'
                : 'bg-red-50 text-red-600'
            }`}
          >
            {customer.isActive ? 'Active Account' : 'Inactive Account'}
          </span>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Orders</p>
          <h3 className="mt-2 text-3xl font-bold text-[#192337]">
            {statistics.totalOrders}
          </h3>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            Total Order Value
          </p>
          <h3 className="mt-2 text-3xl font-bold text-[#192337]">
            {formatCurrency(statistics.totalSpent)}
          </h3>
        </div>
      </div>

      {/* Order history */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-bold text-[#192337]">
            Recent Orders
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Showing the latest 10 orders.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-[#F8FAFC] text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Order Date</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Payment</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-10 text-center text-gray-500">
                    This customer hasn't placed any orders yet.
                  </td>
                </tr>
              ) : (
                orders.map(order => (
                  <tr key={order._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-[#192337]">
                      #{order._id.slice(-8).toUpperCase()}
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {formatDate(order.createdAt)}
                    </td>

                    <td className="px-6 py-4 font-medium text-[#192337]">
                      {formatCurrency(order.totalAmount)}
                    </td>

                    <td className="px-6 py-4 capitalize text-gray-600">
                      {order.paymentStatus || '—'}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(order.orderStatus)}`}
                      >
                        {order.orderStatus}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  )
}

export default AdminCustomerDetails
