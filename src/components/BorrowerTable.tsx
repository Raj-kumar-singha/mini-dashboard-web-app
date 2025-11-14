'use client'

import { useState } from 'react'
import { Borrower } from '@/types/borrower'
import { format } from 'date-fns'
import { BorrowerModal } from './BorrowerModal'
import { HiChevronUp, HiChevronDown, HiArrowsUpDown } from 'react-icons/hi2'

interface BorrowerTableProps {
  borrowers: Borrower[]
  onSort: (sortBy: string, sortOrder: 'asc' | 'desc') => void
  sortBy: string
  sortOrder: 'asc' | 'desc'
}

const statusColors: Record<Borrower['status'], string> = {
  active: 'badge-success',
  overdue: 'badge-warning',
  paid: 'badge-info',
  payment_in_progress: 'badge-primary',
  payment_received: 'badge-success',
  defaulted: 'badge-error',
}

const statusLabels: Record<Borrower['status'], string> = {
  active: 'Active',
  overdue: 'Overdue',
  paid: 'Paid',
  payment_in_progress: 'Payment in Progress',
  payment_received: 'Payment Received',
  defaulted: 'Defaulted',
}

export function BorrowerTable({
  borrowers,
  onSort,
  sortBy,
  sortOrder,
}: BorrowerTableProps) {
  const [selectedBorrowerId, setSelectedBorrowerId] = useState<string | null>(null)

  const handleSort = (column: string) => {
    const newOrder =
      sortBy === column && sortOrder === 'asc' ? 'desc' : 'asc'
    onSort(column, newOrder)
  }

  const SortIcon = ({ column }: { column: string }) => {
    if (sortBy !== column) {
      return <HiArrowsUpDown className="w-4 h-4 opacity-30" />
    }
    return sortOrder === 'asc' ? (
      <HiChevronUp className="w-4 h-4" />
    ) : (
      <HiChevronDown className="w-4 h-4" />
    )
  }

  return (
    <>
      {/* Mobile Card View */}
      <div className="block md:hidden space-y-3">
        {borrowers.length === 0 ? (
          <div className="text-center py-8 text-base-content">
            No borrowers found
          </div>
        ) : (
          borrowers.map((borrower) => {
            const handleCardClick = () => {
              setSelectedBorrowerId(borrower.id)
            }

            return (
              <div
                key={borrower.id}
                onClick={handleCardClick}
                className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-md transition-shadow cursor-pointer w-full"
              >
                <div className="card-body p-3 sm:p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1 min-w-0 pr-2">
                      <h3 className="font-semibold text-base-content text-lg truncate">
                        {borrower.customerName}
                      </h3>
                      <p className="text-sm text-base-content/70 mt-1 truncate">
                        {borrower.loanId}
                      </p>
                    </div>
                    <span className={`badge ${statusColors[borrower.status]} whitespace-nowrap flex-shrink-0`}>
                      {statusLabels[borrower.status]}
                    </span>
                  </div>
                  <div className="divider my-2"></div>
                  <div className="grid grid-cols-2 gap-2 sm:gap-3 text-sm">
                    <div>
                      <p className="text-base-content/60 text-xs">Amount Due</p>
                      <p className="font-semibold text-base-content">
                        ₹{borrower.amountDue.toLocaleString('en-IN')}
                      </p>
                    </div>
                    <div>
                      <p className="text-base-content/60 text-xs">Due Date</p>
                      <p className="font-semibold text-base-content">
                        {format(new Date(borrower.dueDate), 'MMM dd, yyyy')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th className="text-base-content">
                <button
                  onClick={() => handleSort('customerName')}
                  className="flex items-center gap-2 hover:opacity-70 text-base-content"
                >
                  Customer Name
                  <SortIcon column="customerName" />
                </button>
              </th>
              <th className="text-base-content">Loan ID</th>
              <th className="text-base-content whitespace-nowrap">Status</th>
              <th className="text-base-content">
                <button
                  onClick={() => handleSort('amountDue')}
                  className="flex items-center gap-2 hover:opacity-70 text-base-content"
                >
                  Amount Due
                  <SortIcon column="amountDue" />
                </button>
              </th>
              <th className="text-base-content">
                <button
                  onClick={() => handleSort('dueDate')}
                  className="flex items-center gap-2 hover:opacity-70 text-base-content"
                >
                  Due Date
                  <SortIcon column="dueDate" />
                </button>
              </th>
              <th className="text-base-content">Actions</th>
            </tr>
          </thead>
          <tbody>
            {borrowers.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-8 text-base-content">
                  No borrowers found
                </td>
              </tr>
            ) : (
              borrowers.map((borrower) => {
                const handleRowClick = () => {
                  setSelectedBorrowerId(borrower.id)
                }
                
                const handleButtonClick = (e: React.MouseEvent) => {
                  e.stopPropagation()
                  setSelectedBorrowerId(borrower.id)
                }

                return (
                  <tr
                    key={borrower.id}
                    className="hover cursor-pointer"
                    onClick={handleRowClick}
                  >
                    <td className="font-medium text-base-content">{borrower.customerName}</td>
                    <td className="text-base-content">{borrower.loanId}</td>
                    <td className="whitespace-nowrap">
                      <span
                        className={`badge ${statusColors[borrower.status]} whitespace-nowrap`}
                      >
                        <span className="hidden lg:inline">{statusLabels[borrower.status]}</span>
                        <span className="lg:hidden">
                          {borrower.status === 'payment_in_progress' ? 'In Progress' :
                           borrower.status === 'payment_received' ? 'Received' :
                           statusLabels[borrower.status]}
                        </span>
                      </span>
                    </td>
                    <td className="text-base-content">
                      ₹{borrower.amountDue.toLocaleString('en-IN')}
                    </td>
                    <td className="text-base-content">{format(new Date(borrower.dueDate), 'MMM dd, yyyy')}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-ghost"
                        onClick={handleButtonClick}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
      {selectedBorrowerId && (
        <BorrowerModal
          key={selectedBorrowerId}
          borrowerId={selectedBorrowerId}
          onClose={() => setSelectedBorrowerId(null)}
        />
      )}
    </>
  )
}

