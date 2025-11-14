import { useQuery } from '@tanstack/react-query'
import { AnalyticsData } from '@/types/borrower'

export function useAnalytics() {
  return useQuery<AnalyticsData>({
    queryKey: ['analytics'],
    queryFn: async () => {
      const response = await fetch('/api/analytics')
      if (!response.ok) {
        throw new Error('Failed to fetch analytics')
      }
      return response.json()
    },
  })
}

