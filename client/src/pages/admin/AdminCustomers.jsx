
import { useEffect, useState } from 'react'
import { getAllCustomers, updateCustomerStatus } from '../../services/authApi'
import { Link } from 'react-router-dom'

function AdminCustomers() {
  const [customers, setCustomers] = useState([])
  const [updatingCustomerId, setUpdatingCustomerId] = useState(null)
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalCustomers: 0,
    limit: 10
  })

  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch customers when the page or search term changes.
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchCustomers()
    }, 400)

    return () => clearTimeout(timer)
  }, [search, pagination.currentPage])

  async function fetchCustomers() {
    try {
      setLoading(true)
      setError('')

      const data = await getAllCustomers({
        page: pagination.currentPage,
        limit: 10,
        search: search.trim()
      })

      setCustomers(data.customers || [])
      setPagination(data.pagination)
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load customers. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  async function handleToggleStatus(customer) {
    const nextStatus = !customer.isActive

    const action = nextStatus ? 'activate' : 'deactivate'

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${customer.name}'s account?`
    )

    if (!confirmed) return

    try {
      setUpdatingCustomerId(customer._id)

      await updateCustomerStatus(customer._id, nextStatus)

      // Update the customer in the existing list without refetching.
      setCustomers(prev =>
        prev.map(item =>
          item._id === customer._id
            ? { ...item, isActive: nextStatus }
            : item
        )
      )
    } catch (err) {
      alert(
        err.response?.data?.message ||
        'Unable to update customer status.'
      )
    } finally {
      setUpdatingCustomerId(null)
    }
  }

  function handleSearchChange(e) {
    setSearch(e.target.value)
    setPagination(prev => ({
      ...prev,
      currentPage: 1
    }))
  }

  function formatDate(date) {
    if (!date) return '—'

    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

  return (
    <div className="space-y-6">

      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-[#192337]">
          Customers
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          View and manage your registered customers.
        </p>
      </div>

      {/* Customer count */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-gray-500">Total Customers</p>
        <h2 className="mt-2 text-3xl font-bold text-[#192337]">
          {pagination.totalCustomers}
        </h2>
      </div>

      {/* Customer table card */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

        {/* Search */}
        <div className="border-b border-gray-100 p-5">
          <input
            type="text"
            value={search}
            onChange={handleSearchChange}
            placeholder="Search by customer name or email..."
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#4F3BFF] sm:max-w-md"
          />
        </div>

        {error && (
          <div className="m-5 rounded-lg bg-red-50 p-4 text-sm text-red-600">
            {error}
            <button
              onClick={fetchCustomers}
              className="ml-2 font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-[#F8FAFC] text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-6 py-4 font-semibold">Customer</th>
                <th className="px-6 py-4 font-semibold">Email</th>
                <th className="px-6 py-4 font-semibold">Joined On</th>
                <th className="px-6 py-4 font-semibold">Account Status</th>
                <th className="px-6 py-4 font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan="4" className="px-6 py-12 text-center text-gray-500">
                    Loading customers...
                  </td>
                </tr>
              ) : customers.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 py-12 text-center text-gray-500">
                    No customers found.
                  </td>
                </tr>
              ) : (
                customers.map(customer => (
                  <tr
                    key={customer._id}
                    className="transition hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 font-medium">
                      <Link
                        to={`/admin/customers/${customer._id}`}
                        className="text-[#192337] transition hover:text-[#4F3BFF]"
                      >
                        {customer.name}
                      </Link>
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {customer.email}
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {formatDate(customer.createdAt)}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${customer.isActive
                          ? 'bg-green-50 text-green-700'
                          : 'bg-red-50 text-red-600'
                          }`}
                      >
                        {customer.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleToggleStatus(customer)}
                        disabled={updatingCustomerId === customer._id}
                        className={`rounded-lg px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${customer.isActive
                            ? 'bg-red-50 text-red-600 hover:bg-red-100'
                            : 'bg-green-50 text-green-700 hover:bg-green-100'
                          }`}
                      >
                        {updatingCustomerId === customer._id
                          ? 'Updating...'
                          : customer.isActive
                            ? 'Deactivate'
                            : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!loading && pagination.totalCustomers > 0 && (
          <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-gray-500">
              Page {pagination.currentPage} of {pagination.totalPages}
              {' '}({pagination.totalCustomers} customers)
            </p>

            <div className="flex gap-2">
              <button
                disabled={pagination.currentPage <= 1}
                onClick={() =>
                  setPagination(prev => ({
                    ...prev,
                    currentPage: prev.currentPage - 1
                  }))
                }
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-[#192337] transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <button
                disabled={pagination.currentPage >= pagination.totalPages}
                onClick={() =>
                  setPagination(prev => ({
                    ...prev,
                    currentPage: prev.currentPage + 1
                  }))
                }
                className="rounded-lg bg-[#192337] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#263653] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default AdminCustomers
