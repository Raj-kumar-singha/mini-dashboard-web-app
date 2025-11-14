import { Borrower, AnalyticsData } from '@/types/borrower'
import { format, subMonths, isWithinInterval, startOfMonth, endOfMonth } from 'date-fns'

export function getAnalyticsData(borrowers: Borrower[]): AnalyticsData {
  const totalBorrowers = borrowers.length
  const overdueCount = borrowers.filter(b => b.status === 'overdue' || b.status === 'defaulted').length
  const overduePercentage = totalBorrowers > 0 ? (overdueCount / totalBorrowers) * 100 : 0
  const totalRecoveredAmount = borrowers.reduce((sum, b) => sum + b.totalRecovered, 0)
  const totalAmountDue = borrowers.reduce((sum, b) => sum + b.amountDue, 0)
  const activeLoans = borrowers.filter(b => b.status === 'active').length
  const paidLoans = borrowers.filter(b => b.status === 'paid').length

  // Calculate monthly recovery data for last 6 months from actual JSON data
  // Distribute totalRecovered across months based on lastPaymentDate
  const monthlyRecovery = Array.from({ length: 6 }, (_, i) => {
    const month = subMonths(new Date(), 5 - i)
    const monthStart = startOfMonth(month)
    const monthEnd = endOfMonth(month)
    
    // Calculate recovery for this month based on borrowers who made payments
    const monthRecovery = borrowers.reduce((sum, borrower) => {
      if (borrower.lastPaymentDate) {
        const paymentDate = new Date(borrower.lastPaymentDate)
        if (isWithinInterval(paymentDate, { start: monthStart, end: monthEnd })) {
          // Estimate payment amount: if totalRecovered is available, distribute proportionally
          // For simplicity, use a portion of totalRecovered based on loan size
          const estimatedPayment = borrower.totalRecovered > 0 
            ? Math.min(borrower.totalRecovered / 6, borrower.amountDue * 0.2) // Estimate 20% of amount due or 1/6 of total recovered
            : borrower.amountDue * 0.15
          return sum + estimatedPayment
        }
      }
      return sum
    }, 0)
    
    // If no payments found for this month, use average distribution
    const averageMonthlyRecovery = totalRecoveredAmount / 6
    const amount = monthRecovery > 0 ? monthRecovery : averageMonthlyRecovery

    return {
      month: format(month, 'MMM yyyy'),
      amount: Math.max(0, Math.round(amount)),
    }
  })

  return {
    totalBorrowers,
    overdueCount,
    overduePercentage: Math.round(overduePercentage * 100) / 100,
    totalRecoveredAmount,
    totalAmountDue,
    activeLoans,
    paidLoans,
    monthlyRecovery,
  }
}

