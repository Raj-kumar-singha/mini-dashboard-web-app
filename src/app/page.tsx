'use client'

import { useState } from 'react'
import { useBorrowers } from '@/hooks/useBorrowers'
import { BorrowerTable } from '@/components/BorrowerTable'
import { Pagination } from '@/components/Pagination'
import { FaCircleXmark } from 'react-icons/fa6'

export default function DashboardPage() {
  const [page, setPage] = useState(1)
  const [limit] = useState(10)
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('customerName')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')
  const [searchInput, setSearchInput] = useState('')

  const { data, isLoading, error } = useBorrowers({
    page,
    limit,
    search,
    sortBy,
    sortOrder,
  })

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Trim search input to handle accidental spaces
    const trimmedSearch = searchInput.trim()
    setSearch(trimmedSearch)
    setSearchInput(trimmedSearch)
    setPage(1)
  }

  const handleSort = (newSortBy: string, newSortOrder: 'asc' | 'desc') => {
    setSortBy(newSortBy)
    setSortOrder(newSortOrder)
    setPage(1)
  }

  const handlePageChange = (newPage: number) => {
    setPage(newPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="w-full max-w-full px-2 sm:px-3 md:container md:mx-auto md:px-4 py-4 md:py-8">
      <div className="mb-4 md:mb-6">
        <h1 className="text-2xl md:text-4xl font-bold mb-2 text-base-content">Dashboard</h1>
        <p className="text-sm md:text-base text-base-content/70">
          Manage and monitor borrower accounts and loan statuses
        </p>
      </div>

      {/* Search and Filters */}
      <div className="card bg-base-200 shadow-xl mb-4 md:mb-6 w-full overflow-hidden">
        <div className="card-body p-3 sm:p-4 md:p-6 w-full">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-3 md:gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search by name, loan ID, or email..."
                className="input input-bordered w-full text-sm md:text-base"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="btn btn-primary flex-1 md:flex-none">
                Search
              </button>
              {search && (
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    setSearchInput('')
                    setSearch('')
                    setPage(1)
                  }}
                >
                  Clear
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Table Card */}
      <div className="card bg-base-200 shadow-xl w-full overflow-hidden">
        <div className="card-body p-2 sm:p-3 md:p-6 w-full">
          {isLoading ? (
            <div className="flex justify-center items-center py-12">
              <span className="loading loading-spinner loading-lg"></span>
            </div>
          ) : error ? (
            <div className="alert alert-error">
              <FaCircleXmark className="h-6 w-6 shrink-0" />
              <span>Error loading borrowers. Please try again.</span>
            </div>
          ) : data ? (
            <>
              <div className="mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <p className="text-sm text-base-content/70">
                    Showing {data.borrowers.length} of {data.total} borrowers
                  </p>
                </div>
              </div>
              <BorrowerTable
                borrowers={data.borrowers}
                onSort={handleSort}
                sortBy={sortBy}
                sortOrder={sortOrder}
              />
              {data.totalPages > 1 && (
                <div className="mt-6">
                  <Pagination
                    currentPage={page}
                    totalPages={data.totalPages}
                    onPageChange={handlePageChange}
                  />
                </div>
              )}
            </>
          ) : null}
        </div>
      </div>
    </div>
  )
}

