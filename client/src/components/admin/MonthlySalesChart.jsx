
import { useEffect, useState } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

import { getMonthlySalesStats } from '../../services/orderApi'

const formatINR = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(value)

function formatMonth(month) {
  const [year, monthNumber] = month.split('-')

  return new Date(
    Number(year),
    Number(monthNumber) - 1,
    1
  ).toLocaleDateString('en-IN', {
    month: 'short',
    year: '2-digit'
  })
}

export default function MonthlySalesChart() {
  const [monthlyData, setMonthlyData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchSales() {
      try {
        const data = await getMonthlySalesStats()
        setMonthlyData(data.monthlyData)
      } catch (err) {
        console.error('Sales chart error:', err)

        setError(
          err.response?.data?.message ||
          'Unable to load sales analytics.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchSales()
  }, [])

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-[#192337]">
          Monthly Sales Overview
        </h2>

        <p className="mt-1 text-sm text-slate-400">
          Order value over the last 12 months
        </p>
      </div>

      {loading ? (
        <div className="flex h-72 items-center justify-center text-sm text-slate-400">
          Loading sales data...
        </div>
      ) : error ? (
        <div className="flex h-72 items-center justify-center text-sm text-red-500">
          {error}
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={monthlyData}
            margin={{ top: 10, right: 10, left: 10, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              tickFormatter={formatMonth}
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tickFormatter={(value) =>
                `₹${new Intl.NumberFormat('en-IN', {
                  notation: 'compact',
                  maximumFractionDigits: 1
                }).format(value)}`
              }
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              formatter={(value) => [
                formatINR(value),
                'Order Value'
              ]}
              labelFormatter={(label) => formatMonth(label)}
              contentStyle={{
                borderRadius: '12px',
                border: '1px solid #E2E8F0'
              }}
            />

            <Bar
              dataKey="totalSales"
              name="Order Value"
              fill="#4F3BFF"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
