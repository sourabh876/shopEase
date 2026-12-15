
import { useEffect, useState } from 'react'
import { getAdminDashboardStats } from '../../services/orderApi'
import MonthlySalesChart from '../../components/admin/MonthlySalesChart'

const currency = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
})

function StatCard({ title, value, description, icon }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                    {title}
                </p>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-xl text-[#4F3BFF]">
                    {icon}
                </div>
            </div>

            <h2 className="mt-5 text-2xl font-bold text-[#192337]">
                {value}
            </h2>

            <p className="mt-2 text-xs text-slate-400">
                {description}
            </p>
        </div>
    )
}

function getStatusStyle(status) {
    const styles = {
        placed: 'bg-blue-50 text-blue-700',
        confirmed: 'bg-indigo-50 text-indigo-700',
        processing: 'bg-amber-50 text-amber-700',
        shipped: 'bg-violet-50 text-violet-700',
        delivered: 'bg-green-50 text-green-700',
        cancelled: 'bg-red-50 text-red-700'
    }

    return styles[status] || 'bg-slate-100 text-slate-600'
}

export default function AdminDashboard() {
    const [stats, setStats] = useState(null)
    const [recentOrders, setRecentOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    async function fetchDashboardData() {
        try {
            setLoading(true)
            setError('')

            const data = await getAdminDashboardStats()

            setStats(data.stats)
            setRecentOrders(data.recentOrders)
        } catch (error) {
            console.error('Dashboard error:', error)

            setError(
                error.response?.data?.message ||
                'Unable to load dashboard data.'
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchDashboardData()
    }, [])

    if (loading) {
        return (
            <div className="p-8 text-center text-slate-500">
                Loading dashboard...
            </div>
        )
    }

    if (error) {
        return (
            <div className="rounded-xl border border-red-200 bg-red-50 p-5">
                <p className="text-red-600">{error}</p>

                <button
                    onClick={fetchDashboardData}
                    className="mt-3 rounded-lg bg-[#4F3BFF] px-4 py-2 text-sm font-medium text-white"
                >
                    Try Again
                </button>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            {/* Page heading */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-[#192337]">
                        Dashboard
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Welcome back! Here's what's happening with your store.
                    </p>
                </div>

                <button
                    onClick={fetchDashboardData}
                    className="rounded-xl bg-[#4F3BFF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
                >
                    Refresh Data
                </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    title="Total Orders"
                    value={stats.totalOrders}
                    description="All orders received"
                    icon="📦"
                />

                <StatCard
                    title="Total Revenue"
                    value={currency.format(stats.totalRevenue)}
                    description="Orders marked as paid"
                    icon="💰"
                />

                <StatCard
                    title="Pending Orders"
                    value={stats.pendingOrders}
                    description="Orders not yet completed"
                    icon="⏳"
                />

                <StatCard
                    title="Delivered Orders"
                    value={stats.deliveredOrders}
                    description="Successfully delivered"
                    icon="🚚"
                />
            </div>

            {/* Additional statistics */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <p className="text-sm text-slate-500">
                        Total Order Value
                    </p>

                    <h2 className="mt-3 text-2xl font-bold text-[#192337]">
                        {currency.format(stats.totalOrderValue)}
                    </h2>

                    <p className="mt-2 text-xs text-slate-400">
                        Excludes cancelled orders, including pending payments
                    </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <p className="text-sm text-slate-500">
                        Cancelled Orders
                    </p>

                    <h2 className="mt-3 text-2xl font-bold text-red-600">
                        {stats.cancelledOrders}
                    </h2>

                    <p className="mt-2 text-xs text-slate-400">
                        Total cancelled orders
                    </p>
                </div>
            </div>

            {/* Monthly sales analytics */}
            <MonthlySalesChart />


            {/* Recent orders */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 p-5">
                    <div>
                        <h2 className="font-bold text-[#192337]">
                            Recent Orders
                        </h2>

                        <p className="mt-1 text-xs text-slate-400">
                            Your latest five orders
                        </p>
                    </div>
                </div>

                {recentOrders.length === 0 ? (
                    <div className="p-8 text-center text-sm text-slate-400">
                        No orders available yet.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[700px] text-left text-sm">
                            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                                <tr>
                                    <th className="px-5 py-4">Order ID</th>
                                    <th className="px-5 py-4">Customer</th>
                                    <th className="px-5 py-4">Amount</th>
                                    <th className="px-5 py-4">Payment</th>
                                    <th className="px-5 py-4">Status</th>
                                    <th className="px-5 py-4">Date</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">
                                {recentOrders.map((order) => (
                                    <tr key={order._id} className="hover:bg-slate-50">
                                        <td className="px-5 py-4 font-medium text-[#192337]">
                                            #{order._id.slice(-6).toUpperCase()}
                                        </td>

                                        <td className="px-5 py-4">
                                            <p className="font-medium text-slate-700">
                                                {order.shippingAddress?.name || order.user?.name || 'Customer'}
                                            </p>

                                            <p className="text-xs text-slate-400">
                                                {order.user?.email || order.shippingAddress?.email || ''}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4 font-semibold text-[#192337]">
                                            {currency.format(order.totalAmount)}
                                        </td>

                                        <td className="px-5 py-4 capitalize text-slate-600">
                                            {order.paymentStatus}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(order.orderStatus)}`}>
                                                {order.orderStatus}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4 text-slate-500">
                                            {new Date(order.createdAt).toLocaleDateString('en-IN')}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    )
}
