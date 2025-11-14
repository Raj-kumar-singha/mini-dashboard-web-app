import { NextResponse } from 'next/server'
import { getAnalyticsData } from '@/lib/mockData'
import { getBorrowersData } from '@/lib/mockDataStore'

// Force dynamic rendering for this route
export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const allBorrowers = getBorrowersData()
    const analyticsData = getAnalyticsData(allBorrowers)

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 200))

    return NextResponse.json(analyticsData)
  } catch (error) {
    console.error('Error fetching analytics:', error)
    return NextResponse.json(
      { error: 'Failed to fetch analytics' },
      { status: 500 }
    )
  }
}

