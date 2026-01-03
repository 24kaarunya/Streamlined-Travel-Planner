import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, DollarSign, TrendingUp, TrendingDown, AlertCircle, PieChart } from 'lucide-react'
import { PieChart as RechartsPie, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import Navbar from '../components/Navbar'

export default function BudgetPlanner({ user }) {
  const { id } = useParams()

  const budget = {
    total: 5000,
    categories: [
      { name: 'Accommodation', budgeted: 2000, spent: 1800, color: '#0ea5e9' },
      { name: 'Food & Dining', budgeted: 1200, spent: 800, color: '#8b5cf6' },
      { name: 'Activities', budgeted: 800, spent: 500, color: '#10b981' },
      { name: 'Transportation', budgeted: 600, spent: 400, color: '#f59e0b' },
      { name: 'Shopping', budgeted: 400, spent: 200, color: '#ec4899' }
    ],
    expenses: [
      { id: 1, date: '2026-06-15', category: 'Accommodation', description: 'Hotel Paris - 5 nights', amount: 800 },
      { id: 2, date: '2026-06-16', category: 'Food & Dining', description: 'Dinner at Le Jules Verne', amount: 150 },
      { id: 3, date: '2026-06-17', category: 'Activities', description: 'Eiffel Tower tickets', amount: 60 },
      { id: 4, date: '2026-06-17', category: 'Transportation', description: 'Metro pass - 1 week', amount: 50 },
      { id: 5, date: '2026-06-18', category: 'Activities', description: 'Louvre Museum', amount: 40 }
    ]
  }

  const totalBudgeted = budget.categories.reduce((sum, cat) => sum + cat.budgeted, 0)
  const totalSpent = budget.categories.reduce((sum, cat) => sum + cat.spent, 0)
  const remaining = totalBudgeted - totalSpent
  const percentUsed = (totalSpent / totalBudgeted) * 100

  const pieData = budget.categories.map(cat => ({
    name: cat.name,
    value: cat.spent,
    color: cat.color
  }))

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link to={`/trip/${id}`} className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Trip
          </Link>
          <h1 className="text-4xl font-bold mb-2">Budget Planner</h1>
          <p className="text-gray-600">Track and manage your trip expenses</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white">
                <DollarSign className="w-5 h-5" />
              </div>
              <div className="text-sm text-gray-600">Total Budget</div>
            </div>
            <div className="text-3xl font-bold">₹{totalBudgeted.toLocaleString()}</div>
          </div>

          <div className="card p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white">
                <TrendingDown className="w-5 h-5" />
              </div>
              <div className="text-sm text-gray-600">Total Spent</div>
            </div>
            <div className="text-3xl font-bold text-purple-600">₹{totalSpent.toLocaleString()}</div>
          </div>

          <div className="card p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div className="text-sm text-gray-600">Remaining</div>
            </div>
            <div className={`text-3xl font-bold ${remaining < 0 ? 'text-red-600' : 'text-green-600'}`}>
              ₹{Math.abs(remaining).toLocaleString()}
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${percentUsed > 90 ? 'from-red-500 to-red-600' : 'from-orange-500 to-orange-600'} flex items-center justify-center text-white`}>
                <AlertCircle className="w-5 h-5" />
              </div>
              <div className="text-sm text-gray-600">Budget Used</div>
            </div>
            <div className="text-3xl font-bold">{percentUsed.toFixed(0)}%</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Spending by Category */}
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-6">Spending by Category</h2>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPie>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RechartsPie>
            </ResponsiveContainer>
          </div>

          {/* Category Breakdown */}
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-6">Category Breakdown</h2>
            <div className="space-y-4">
              {budget.categories.map((category, index) => {
                const percentSpent = (category.spent / category.budgeted) * 100
                const isOverBudget = percentSpent > 100

                return (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }} />
                        <span className="font-semibold">{category.name}</span>
                      </div>
                      <span className="text-sm text-gray-600">
                        ₹{category.spent} / ₹{category.budgeted}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${isOverBudget ? 'bg-red-500' : ''}`}
                        style={{
                          width: `${Math.min(percentSpent, 100)}%`,
                          backgroundColor: isOverBudget ? '#ef4444' : category.color
                        }}
                      />
                    </div>
                    {isOverBudget && (
                      <p className="text-xs text-red-600 mt-1">Over budget by ₹{category.spent - category.budgeted}</p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Recent Expenses */}
        <div className="card p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Recent Expenses</h2>
            <button className="btn-primary">Add Expense</button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Category</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">Description</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-600">Amount</th>
                </tr>
              </thead>
              <tbody>
                {budget.expenses.map(expense => {
                  const category = budget.categories.find(c => c.name === expense.category)
                  return (
                    <tr key={expense.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-gray-600">{expense.date}</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: category?.color }} />
                          {expense.category}
                        </span>
                      </td>
                      <td className="py-3 px-4">{expense.description}</td>
                      <td className="py-3 px-4 text-right font-semibold">₹{expense.amount}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
