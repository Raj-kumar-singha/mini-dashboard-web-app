'use client'

import { AnalyticsData } from '@/types/borrower'
import { FaUsers, FaExclamationTriangle, FaDollarSign, FaCalculator } from 'react-icons/fa'

interface AnalyticsCardsProps {
  data: AnalyticsData
}

export function AnalyticsCards({ data }: AnalyticsCardsProps) {
  const cards = [
    {
      title: 'Total Borrowers',
      value: data.totalBorrowers.toLocaleString('en-IN'),
      icon: <FaUsers className="w-8 h-8" />,
      bgColor: 'bg-primary',
    },
    {
      title: 'Overdue Accounts',
      value: `${data.overduePercentage.toFixed(1)}%`,
      subtitle: `${data.overdueCount} accounts`,
      icon: <FaExclamationTriangle className="w-8 h-8" />,
      bgColor: 'bg-warning',
    },
    {
      title: 'Total Recovered',
      value: `₹${data.totalRecoveredAmount.toLocaleString('en-IN')}`,
      icon: <FaDollarSign className="w-8 h-8" />,
      bgColor: 'bg-success',
    },
    {
      title: 'Total Amount Due',
      value: `₹${data.totalAmountDue.toLocaleString('en-IN')}`,
      icon: <FaCalculator className="w-8 h-8" />,
      bgColor: 'bg-info',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => (
        <div key={index} className="card bg-base-200 shadow-xl">
          <div className="card-body">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="card-title text-base text-base-content">{card.title}</h2>
                <p className="text-2xl font-bold mt-2 text-base-content">{card.value}</p>
                {card.subtitle && (
                  <p className="text-sm text-base-content/70 mt-1">
                    {card.subtitle}
                  </p>
                )}
              </div>
              <div className={`${card.bgColor} text-primary-content p-3 rounded-lg`}>
                {card.icon}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

