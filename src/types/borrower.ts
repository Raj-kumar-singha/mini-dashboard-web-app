export type LoanStatus = 
  | 'active' 
  | 'overdue' 
  | 'paid' 
  | 'payment_in_progress' 
  | 'payment_received' 
  | 'defaulted'

export interface Borrower {
  id: string
  customerName: string
  loanId: string
  status: LoanStatus
  amountDue: number
  dueDate: string
  email: string
  phone: string
  principalAmount: number
  interestRate: number
  totalRecovered: number
  lastPaymentDate?: string
  nextPaymentDate?: string
}

export interface BorrowersResponse {
  borrowers: Borrower[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface AnalyticsData {
  totalBorrowers: number
  overdueCount: number
  overduePercentage: number
  totalRecoveredAmount: number
  totalAmountDue: number
  activeLoans: number
  paidLoans: number
  monthlyRecovery: Array<{
    month: string
    amount: number
  }>
}

