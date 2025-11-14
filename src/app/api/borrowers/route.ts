import { NextRequest, NextResponse } from 'next/server'
import { BorrowersResponse } from '@/types/borrower'
import { getBorrowersData } from '@/lib/mockDataStore'

// Force dynamic rendering for this route
export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const allBorrowers = getBorrowersData()
    const searchParams = request.nextUrl.searchParams
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = (searchParams.get('search') || '').trim()
    const sortBy = searchParams.get('sortBy') || 'customerName'
    const sortOrder = searchParams.get('sortOrder') || 'asc'

    // Filter by search term
    let filtered = allBorrowers
    if (search) {
      const searchLower = search.toLowerCase()
      filtered = allBorrowers.filter(
        (b) =>
          b.customerName.toLowerCase().includes(searchLower) ||
          b.loanId.toLowerCase().includes(searchLower) ||
          b.email.toLowerCase().includes(searchLower)
      )
    }

    // Sort
    filtered.sort((a, b) => {
      let aValue: string | number
      let bValue: string | number

      if (sortBy === 'customerName') {
        aValue = a.customerName
        bValue = b.customerName
      } else if (sortBy === 'amountDue') {
        aValue = a.amountDue
        bValue = b.amountDue
      } else if (sortBy === 'dueDate') {
        aValue = a.dueDate
        bValue = b.dueDate
      } else {
        aValue = a.customerName
        bValue = b.customerName
      }

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortOrder === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue)
      } else {
        return sortOrder === 'asc'
          ? (aValue as number) - (bValue as number)
          : (bValue as number) - (aValue as number)
      }
    })

    // Paginate
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedBorrowers = filtered.slice(startIndex, endIndex)

    const response: BorrowersResponse = {
      borrowers: paginatedBorrowers,
      total: filtered.length,
      page,
      limit,
      totalPages: Math.ceil(filtered.length / limit),
    }

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 300))

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching borrowers:', error)
    return NextResponse.json(
      { error: 'Failed to fetch borrowers' },
      { status: 500 }
    )
  }
}

