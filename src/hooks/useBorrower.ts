import { useQuery } from '@tanstack/react-query'
import { Borrower } from '@/types/borrower'

export function useBorrower(id: string | null) {
  return useQuery<Borrower>({
    queryKey: ['borrower', id],
    queryFn: async () => {
      if (!id) throw new Error('Borrower ID is required')
      const response = await fetch(`/api/borrowers/${encodeURIComponent(id)}`)
      if (!response.ok) {
        throw new Error('Failed to fetch borrower')
      }
      const data = await response.json()
      // Verify the returned borrower matches the requested ID
      if (data.id !== id) {
        throw new Error('Borrower ID mismatch')
      }
      return data
    },
    enabled: !!id,
    staleTime: 0, // Always refetch when borrowerId changes
    gcTime: 0, // Don't cache to prevent showing wrong borrower (gcTime is the new name for cacheTime in v5)
  })
}

