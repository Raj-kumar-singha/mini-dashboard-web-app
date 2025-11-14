'use client'

import { AnalyticsData } from '@/types/borrower'
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

interface AnalyticsChartsProps {
  data: AnalyticsData
}

const COLORS = ['#3b82f6', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6']

export function AnalyticsCharts({ data }: AnalyticsChartsProps) {
  // Prepare pie chart data for loan status distribution
  const statusDistribution = [
    { name: 'Active Loans', value: data.activeLoans },
    { name: 'Overdue Accounts', value: data.overdueCount },
    { name: 'Paid Loans', value: data.paidLoans },
  ]

  // Prepare bar chart data for monthly recovery
  const monthlyRecoveryData = data.monthlyRecovery.map((item) => ({
    month: item.month,
    amount: item.amount / 100000, // Convert to lakhs for better readability
  }))

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Overdue Percentage & Status Distribution */}
      <div className="card bg-base-200 shadow-xl">
        <div className="card-body">
          <h2 className="card-title mb-4 text-base-content">Loan Status Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name}: ${(percent * 100).toFixed(0)}%`
                }
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusDistribution.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-base-content">Overdue Percentage:</span>
              <span className="text-lg font-bold text-warning">
                {data.overduePercentage.toFixed(2)}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-base-content">Total Overdue Accounts:</span>
              <span className="text-lg font-semibold text-base-content">
                {data.overdueCount}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Monthly Recovery Chart */}
      <div className="card bg-base-200 shadow-xl">
        <div className="card-body">
          <h2 className="card-title mb-4 text-base-content">Monthly Recovery Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyRecoveryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="month"
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis
                label={{
                  value: 'Amount (Lakhs ₹)',
                  angle: -90,
                  position: 'insideLeft',
                }}
              />
              <Tooltip
                formatter={(value: number) => [
                  `₹${(value * 100000).toLocaleString('en-IN')}`,
                  'Recovered',
                ]}
              />
              <Legend />
              <Bar dataKey="amount" fill="#3b82f6" name="Recovered Amount" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-base-content">Total Recovered:</span>
              <span className="text-lg font-bold text-success">
                ₹{data.totalRecoveredAmount.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

