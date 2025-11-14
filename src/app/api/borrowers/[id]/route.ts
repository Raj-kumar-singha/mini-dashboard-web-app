import { NextRequest, NextResponse } from 'next/server'
import { getBorrowersData } from '@/lib/mockDataStore'

// Force dynamic rendering for this route
export const dynamic = 'force-dynamic'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const allBorrowers = getBorrowersData()
    const { id } = await params
    // Decode the ID in case it was URL encoded
    const decodedId = decodeURIComponent(id)
    const borrower = allBorrowers.find((b) => b.id === decodedId)

    if (!borrower) {
      console.error(`Borrower not found for ID: ${decodedId}`)
      return NextResponse.json(
        { error: 'Borrower not found' },
        { status: 404 }
      )
    }

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 200))

    // Return borrower with verified ID
    return NextResponse.json(borrower)
  } catch (error) {
    console.error('Error fetching borrower:', error)
    return NextResponse.json(
      { error: 'Failed to fetch borrower' },
      { status: 500 }
    )
  }
}

