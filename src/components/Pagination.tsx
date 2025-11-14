'use client'

import { useState, useEffect } from 'react'
import { HiChevronLeft, HiChevronRight, HiChevronDoubleLeft, HiChevronDoubleRight } from 'react-icons/hi2'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const getPageNumbers = () => {
    const pages: (number | string)[] = []
    const maxVisible = 5

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i)
        }
        pages.push('ellipsis')
        pages.push(totalPages)
      } else if (currentPage >= totalPages - 2) {
        pages.push(1)
        pages.push('ellipsis')
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i)
        }
      } else {
        pages.push(1)
        pages.push('ellipsis')
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i)
        }
        pages.push('ellipsis')
        pages.push(totalPages)
      }
    }

    return pages
  }

  const canGoFirst = currentPage > 1
  const canGoPrevious = currentPage > 1
  const canGoNext = currentPage < totalPages
  const canGoLast = currentPage < totalPages

  // Simplified page numbers for mobile (show fewer pages)
  const getMobilePageNumbers = () => {
    if (totalPages <= 5) {
      return getPageNumbers()
    }
    
    const pages: (number | string)[] = []
    if (currentPage <= 2) {
      pages.push(1, 2, 3)
      if (totalPages > 3) {
        pages.push('ellipsis')
        pages.push(totalPages)
      }
    } else if (currentPage >= totalPages - 1) {
      pages.push(1)
      pages.push('ellipsis')
      pages.push(totalPages - 2, totalPages - 1, totalPages)
    } else {
      pages.push(1)
      pages.push('ellipsis')
      pages.push(currentPage - 1, currentPage, currentPage + 1)
      pages.push('ellipsis')
      pages.push(totalPages)
    }
    return pages
  }

  return (
    <div className="flex flex-col gap-3 pt-4 border-t border-base-300">
      {/* Page Info - Mobile */}
      <div className="text-xs sm:text-sm text-base-content/70 text-center sm:hidden">
        Page <span className="font-semibold text-base-content">{currentPage}</span> of{' '}
        <span className="font-semibold text-base-content">{totalPages}</span>
      </div>

      {/* Pagination Controls */}
      <div className="flex items-center justify-center gap-0.5 sm:gap-1 md:gap-2">
        {/* First Page Button - Hidden on mobile */}
        <button
          className="btn btn-xs sm:btn-sm btn-ghost btn-square hidden md:flex"
          onClick={() => onPageChange(1)}
          disabled={!canGoFirst}
          aria-label="First page"
          title="First page"
        >
          <HiChevronDoubleLeft className="w-3 h-3 sm:w-4 sm:h-4" />
        </button>

        {/* Previous Button */}
        <button
          className="btn btn-xs sm:btn-sm btn-ghost btn-square sm:btn-sm"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={!canGoPrevious}
          aria-label="Previous page"
          title="Previous"
        >
          <HiChevronLeft className="w-3 h-3 sm:w-4 sm:h-4" />
        </button>

        {/* Page Numbers - Mobile optimized */}
        <div className="flex items-center gap-0.5 sm:gap-1">
          {(isMobile ? getMobilePageNumbers() : getPageNumbers()).map((page, index) => {
            if (page === 'ellipsis') {
              return (
                <span
                  key={`ellipsis-${index}`}
                  className="px-1 sm:px-2 py-1 text-xs sm:text-sm text-base-content/50"
                >
                  ...
                </span>
              )
            }

            const isActive = currentPage === page

            return (
              <button
                key={page}
                className={`btn btn-xs sm:btn-sm min-w-[1.75rem] sm:min-w-[2.25rem] md:min-w-[2.5rem] px-1 sm:px-2 ${
                  isActive
                    ? 'btn-primary text-primary-content font-semibold'
                    : 'btn-ghost hover:bg-base-300'
                }`}
                onClick={() => onPageChange(page as number)}
                aria-label={`Go to page ${page}`}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="text-xs sm:text-sm">{page}</span>
              </button>
            )
          })}
        </div>

        {/* Next Button */}
        <button
          className="btn btn-xs sm:btn-sm btn-ghost btn-square sm:btn-sm"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!canGoNext}
          aria-label="Next page"
          title="Next"
        >
          <HiChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
        </button>

        {/* Last Page Button - Hidden on mobile */}
        <button
          className="btn btn-xs sm:btn-sm btn-ghost btn-square hidden md:flex"
          onClick={() => onPageChange(totalPages)}
          disabled={!canGoLast}
          aria-label="Last page"
          title="Last page"
        >
          <HiChevronDoubleRight className="w-3 h-3 sm:w-4 sm:h-4" />
        </button>
      </div>

      {/* Page Info - Desktop */}
      <div className="hidden sm:flex text-xs md:text-sm text-base-content/70 justify-center">
        Page <span className="font-semibold text-base-content ml-1">{currentPage}</span> of{' '}
        <span className="font-semibold text-base-content ml-1">{totalPages}</span>
      </div>
    </div>
  )
}

