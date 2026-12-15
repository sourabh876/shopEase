import { useEffect, useMemo, useState } from 'react'
import {
    getAllOrders,
    updateOrderStatus,
    getOrderById,
    downloadInvoice
} from '../../services/orderApi'

function AdminOrders() {
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('all')
    const [paymentFilter, setPaymentFilter] = useState('all')
    const [updatingId, setUpdatingId] = useState(null)
    const [selectedOrder, setSelectedOrder] = useState(null)
    const [detailsLoading, setDetailsLoading] = useState(false)
    const [detailsError, setDetailsError] = useState('')
    const [downloading, setDownloading] = useState(false)


    async function handleViewDetails(orderId) {
        try {
            setDetailsLoading(true)
            setDetailsError('')
            setSelectedOrder(null)

            const order = await getOrderById(orderId)

            setSelectedOrder(order)

        } catch (error) {
            console.error(error)

            setDetailsError(
                error.response?.data?.message ||
                'Unable to load order details.'
            )

        } finally {
            setDetailsLoading(false)
        }
    }

    async function handleDownloadInvoice() {
        if (!selectedOrder) return

        try {
            setDownloading(true)

            await downloadInvoice(selectedOrder._id)

        } catch (error) {
            console.error(error)
            alert('Unable to download invoice.')

        } finally {
            setDownloading(false)
        }
    }

    async function fetchOrders() {
        try {
            setLoading(true)
            setError('')

            const data = await getAllOrders()

            setOrders(data.orders || [])

        } catch (error) {
            console.error(error)

            setError(
                error.response?.data?.message ||
                'Unable to load orders.'
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchOrders()
    }, [])

    const filteredOrders = useMemo(() => {
        return orders.filter(order => {
            const searchText = search.toLowerCase()

            const matchesSearch =
                order._id?.toLowerCase().includes(searchText) ||
                order.shippingAddress?.name
                    ?.toLowerCase()
                    .includes(searchText) ||
                order.shippingAddress?.email
                    ?.toLowerCase()
                    .includes(searchText)

            const matchesStatus =
                statusFilter === 'all' ||
                order.orderStatus === statusFilter

            const matchesPayment =
                paymentFilter === 'all' ||
                order.paymentStatus === paymentFilter

            return (
                matchesSearch &&
                matchesStatus &&
                matchesPayment
            )
        })
    }, [orders, search, statusFilter, paymentFilter])

    async function handleStatusChange(orderId, newStatus) {
        try {
            setUpdatingId(orderId)

            await updateOrderStatus(orderId, newStatus)

            setOrders(previous =>
                previous.map(order =>
                    order._id === orderId
                        ? { ...order, orderStatus: newStatus }
                        : order
                )
            )

        } catch (error) {
            console.error(error)

            alert(
                error.response?.data?.message ||
                'Unable to update order status.'
            )
        } finally {
            setUpdatingId(null)
        }
    }

    const formatDate = date =>
        new Date(date).toLocaleDateString('en-IN')

    const formatMoney = amount =>
        `₹${Number(amount).toLocaleString('en-IN')}`

    function statusStyle(status) {
        const styles = {
            placed: 'bg-blue-100 text-blue-700',
            confirmed: 'bg-indigo-100 text-indigo-700',
            processing: 'bg-amber-100 text-amber-700',
            shipped: 'bg-purple-100 text-purple-700',
            delivered: 'bg-green-100 text-green-700',
            cancelled: 'bg-red-100 text-red-700'
        }

        return styles[status] || 'bg-slate-100 text-slate-700'
    }

    return (
        <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-6">

            <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">

                {/* Sidebar */}
                <aside className="h-fit overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                    <div className="bg-[#192337] p-5 text-white">
                        <h2 className="text-lg font-bold">
                            ORDER MANAGEMENT
                        </h2>

                        <p className="mt-1 text-sm text-slate-400">
                            Track & manage orders
                        </p>
                    </div>

                    <div className="space-y-6 p-5">

                        <div>
                            <p className="text-sm font-semibold text-slate-800">
                                ADMIN CONTROLS
                            </p>

                            <span className="mt-2 inline-block rounded-lg bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
                                Administrator
                            </span>
                        </div>

                        <div className="border-t border-slate-200 pt-5">
                            <p className="mb-3 text-sm font-bold text-slate-900">
                                FILTER ORDERS
                            </p>

                            <label className="mb-2 block text-sm text-slate-600">
                                Order Status
                            </label>

                            <select
                                value={statusFilter}
                                onChange={e => setStatusFilter(e.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm outline-none focus:border-violet-500"
                            >
                                <option value="all">All statuses</option>
                                <option value="placed">Placed</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="processing">Processing</option>
                                <option value="shipped">Shipped</option>
                                <option value="delivered">Delivered</option>
                                <option value="cancelled">Cancelled</option>
                            </select>

                            <label className="mb-2 mt-5 block text-sm text-slate-600">
                                Payment Status
                            </label>

                            <select
                                value={paymentFilter}
                                onChange={e => setPaymentFilter(e.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm outline-none focus:border-violet-500"
                            >
                                <option value="all">All payments</option>
                                <option value="pending">Pending</option>
                                <option value="paid">Paid</option>
                            </select>

                            <button
                                onClick={() => {
                                    setSearch('')
                                    setStatusFilter('all')
                                    setPaymentFilter('all')
                                }}
                                className="mt-4 w-full rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-violet-600 hover:bg-violet-50"
                            >
                                Reset Filters
                            </button>
                        </div>

                    </div>
                </aside>

                {/* Main content */}
                <main className="min-w-0">

                    {/* Page heading */}
                    <section className="mb-6 flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:flex-row md:items-center">

                        <div>
                            <h1 className="text-2xl font-bold text-[#172554]">
                                All Orders
                            </h1>

                            <p className="mt-1 text-sm text-slate-500">
                                Showing {filteredOrders.length} orders
                            </p>
                        </div>

                        <button
                            onClick={fetchOrders}
                            className="rounded-xl bg-[#4F3BFF] px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
                        >
                            Refresh Orders
                        </button>

                    </section>

                    {/* Search */}
                    <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                        <input
                            type="text"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search order ID, customer name or email..."
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-violet-500"
                        />
                    </div>

                    {/* Orders */}
                    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                        {loading ? (
                            <div className="p-12 text-center text-slate-500">
                                Loading orders...
                            </div>
                        ) : error ? (
                            <div className="p-12 text-center text-red-600">
                                {error}
                                <button
                                    onClick={fetchOrders}
                                    className="ml-2 font-semibold text-violet-600"
                                >
                                    Retry
                                </button>
                            </div>
                        ) : filteredOrders.length === 0 ? (
                            <div className="p-12 text-center text-slate-500">
                                No orders found.
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[1050px] text-left">

                                    <thead className="bg-[#192337] text-sm text-white">
                                        <tr>
                                            <th className="p-4">Order ID</th>
                                            <th className="p-4">Customer</th>
                                            <th className="p-4">Date</th>
                                            <th className="p-4">Total</th>
                                            <th className="p-4">Payment</th>
                                            <th className="p-4">Status</th>
                                            <th className="p-4">Update Status</th>
                                            <th className="p-4">Action</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {filteredOrders.map(order => (
                                            <tr
                                                key={order._id}
                                                className="border-b border-slate-100 text-sm hover:bg-slate-50"
                                            >
                                                <td className="p-4 font-semibold text-slate-800">
                                                    #{order._id.slice(-8)}
                                                </td>

                                                <td className="p-4">
                                                    <p className="font-semibold text-slate-800">
                                                        {order.shippingAddress?.name}
                                                    </p>

                                                    <p className="text-xs text-slate-500">
                                                        {order.shippingAddress?.email}
                                                    </p>
                                                </td>

                                                <td className="p-4 text-slate-600">
                                                    {formatDate(order.createdAt)}
                                                </td>

                                                <td className="p-4 font-semibold text-slate-800">
                                                    {formatMoney(order.totalAmount)}
                                                </td>

                                                <td className="p-4">
                                                    <span className="rounded-lg bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-700">
                                                        {order.paymentStatus}
                                                    </span>
                                                </td>

                                                <td className="p-4">
                                                    <span className={`rounded-lg px-2 py-1 text-xs font-semibold ${statusStyle(order.orderStatus)}`}>
                                                        {order.orderStatus}
                                                    </span>
                                                </td>

                                                <td className="p-4">
                                                    <select
                                                        value={order.orderStatus}
                                                        disabled={
                                                            updatingId === order._id ||
                                                            ['delivered', 'cancelled'].includes(order.orderStatus)
                                                        }
                                                        onChange={e =>
                                                            handleStatusChange(
                                                                order._id,
                                                                e.target.value
                                                            )
                                                        }
                                                        className="rounded-lg border border-slate-200 bg-white p-2 text-xs outline-none focus:border-violet-500 disabled:opacity-50"
                                                    >
                                                        <option value="placed">Placed</option>
                                                        <option value="confirmed">Confirmed</option>
                                                        <option value="processing">Processing</option>
                                                        <option value="shipped">Shipped</option>
                                                        <option value="delivered">Delivered</option>
                                                    </select>

                                                    {updatingId === order._id && (
                                                        <span className="ml-2 text-xs text-slate-400">
                                                            Saving...
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="p-4">
                                                    <button
                                                        onClick={() => handleViewDetails(order._id)}
                                                        className="rounded-lg bg-violet-50 px-3 py-2
               text-xs font-semibold text-violet-700
               hover:bg-violet-100"
                                                    >
                                                        View Details
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>

                                </table>
                            </div>
                        )}

                    </section>

                    {(detailsLoading || detailsError || selectedOrder) && (
                        <div className="fixed inset-0 z-50 flex items-center
                  justify-center bg-slate-950/60 p-4">

                            <div className="max-h-[90vh] w-full max-w-3xl
                    overflow-y-auto rounded-3xl
                    bg-white shadow-2xl">

                                {/* Header */}
                                <div className="sticky top-0 flex items-center
                      justify-between bg-[#192337]
                      px-6 py-5 text-white">

                                    <div>
                                        <h2 className="text-xl font-bold">
                                            Order Details
                                        </h2>

                                        {selectedOrder && (
                                            <p className="mt-1 text-xs text-slate-400">
                                                #{selectedOrder._id}
                                            </p>
                                        )}
                                    </div>

                                    <button
                                        onClick={() => {
                                            setSelectedOrder(null)
                                            setDetailsError('')
                                        }}
                                        className="rounded-lg px-3 py-2
                     text-xl hover:bg-white/10"
                                    >
                                        ×
                                    </button>
                                </div>

                                <div className="p-6">

                                    {detailsLoading ? (
                                        <p className="py-12 text-center text-slate-500">
                                            Loading order details...
                                        </p>
                                    ) : detailsError ? (
                                        <p className="py-12 text-center text-red-600">
                                            {detailsError}
                                        </p>
                                    ) : selectedOrder && (
                                        <div className="space-y-6">

                                            {/* Order summary */}
                                            <section>
                                                <h3 className="mb-3 font-bold text-[#172554]">
                                                    Order Information
                                                </h3>

                                                <div className="grid gap-3 rounded-2xl
                              border border-slate-200
                              bg-slate-50 p-4 sm:grid-cols-2">

                                                    <div>
                                                        <p className="text-xs text-slate-500">
                                                            Order ID
                                                        </p>
                                                        <p className="break-all text-sm font-semibold">
                                                            {selectedOrder._id}
                                                        </p>
                                                    </div>

                                                    <div>
                                                        <p className="text-xs text-slate-500">
                                                            Order Date
                                                        </p>
                                                        <p className="text-sm font-semibold">
                                                            {new Date(
                                                                selectedOrder.createdAt
                                                            ).toLocaleString('en-IN')}
                                                        </p>
                                                    </div>

                                                    <div>
                                                        <p className="text-xs text-slate-500">
                                                            Order Status
                                                        </p>
                                                        <p className="text-sm font-semibold capitalize">
                                                            {selectedOrder.orderStatus}
                                                        </p>
                                                    </div>

                                                    <div>
                                                        <p className="text-xs text-slate-500">
                                                            Payment
                                                        </p>
                                                        <p className="text-sm font-semibold">
                                                            {selectedOrder.paymentMethod} ·{' '}
                                                            {selectedOrder.paymentStatus}
                                                        </p>
                                                    </div>

                                                </div>
                                            </section>

                                            {/* Customer details */}
                                            <section>
                                                <h3 className="mb-3 font-bold text-[#172554]">
                                                    Customer Information
                                                </h3>

                                                <div className="rounded-2xl border
                              border-slate-200 p-4">

                                                    <p className="font-semibold text-slate-800">
                                                        {selectedOrder.shippingAddress?.name}
                                                    </p>

                                                    <p className="mt-1 text-sm text-slate-500">
                                                        {selectedOrder.shippingAddress?.email}
                                                    </p>

                                                    <p className="mt-1 text-sm text-slate-500">
                                                        {selectedOrder.shippingAddress?.phone}
                                                    </p>

                                                    <p className="mt-3 text-sm text-slate-700">
                                                        {selectedOrder.shippingAddress?.address}
                                                    </p>

                                                    <p className="text-sm text-slate-700">
                                                        Pincode: {selectedOrder.shippingAddress?.pincode}
                                                    </p>

                                                </div>
                                            </section>

                                            {/* Products */}
                                            <section>
                                                <h3 className="mb-3 font-bold text-[#172554]">
                                                    Ordered Products
                                                </h3>

                                                <div className="overflow-hidden rounded-2xl
                              border border-slate-200">

                                                    {selectedOrder.items?.map((item, index) => (
                                                        <div
                                                            key={item.product || index}
                                                            className="flex items-center justify-between
                               gap-3 border-b border-slate-100
                               p-4 last:border-0"
                                                        >
                                                            <div className="min-w-0">
                                                                <p className="font-semibold text-slate-800">
                                                                    {item.name}
                                                                </p>

                                                                <p className="text-xs text-slate-500">
                                                                    Quantity: {item.quantity}
                                                                </p>
                                                            </div>

                                                            <p className="shrink-0 font-semibold text-slate-800">
                                                                ₹{Number(item.lineTotal).toLocaleString('en-IN')}
                                                            </p>
                                                        </div>
                                                    ))}

                                                </div>
                                            </section>

                                            {/* Price summary */}
                                            <section className="rounded-2xl bg-slate-50 p-5">

                                                <div className="flex justify-between py-2 text-sm">
                                                    <span className="text-slate-500">
                                                        Subtotal
                                                    </span>

                                                    <span>
                                                        ₹{Number(
                                                            selectedOrder.subtotal
                                                        ).toLocaleString('en-IN')}
                                                    </span>
                                                </div>

                                                <div className="flex justify-between py-2 text-sm">
                                                    <span className="text-slate-500">
                                                        Shipping Fee
                                                    </span>

                                                    <span>
                                                        ₹{Number(
                                                            selectedOrder.shippingFee
                                                        ).toLocaleString('en-IN')}
                                                    </span>
                                                </div>

                                                <div className="mt-3 flex justify-between
                              border-t border-slate-200
                              pt-4 font-bold">

                                                    <span>Total Amount</span>

                                                    <span className="text-lg text-[#4F3BFF]">
                                                        ₹{Number(
                                                            selectedOrder.totalAmount
                                                        ).toLocaleString('en-IN')}
                                                    </span>

                                                </div>
                                            </section>

                                            {/* Invoice */}
                                            <button
                                                onClick={handleDownloadInvoice}
                                                disabled={downloading}
                                                className="flex w-full items-center
                         justify-center gap-2 rounded-xl
                         bg-[#4F3BFF] px-5 py-3
                         font-semibold text-white
                         hover:bg-violet-700
                         disabled:opacity-50"
                                            >
                                                {downloading
                                                    ? 'Generating invoice...'
                                                    : 'Download Invoice'}
                                            </button>

                                        </div>
                                    )}

                                </div>
                            </div>
                        </div>
                    )}

                </main>
            </div>
        </div>
    )
}

export default AdminOrders