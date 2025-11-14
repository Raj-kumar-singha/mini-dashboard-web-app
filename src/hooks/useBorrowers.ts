import { useQuery } from '@tanstack/react-query'
import { BorrowersResponse } from '@/types/borrower'

interface UseBorrowersParams {
  page?: number
  limit?: number
  search?: string
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export function useBorrowers({
  page = 1,
  limit = 10,
  search = '',
  sortBy = 'customerName',
  sortOrder = 'asc',
}: UseBorrowersParams = {}) {
  return useQuery<BorrowersResponse>({
    queryKey: ['borrowers', page, limit, search, sortBy, sortOrder],
    queryFn: async () => {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        sortBy,
        sortOrder,
      })
      if (search && search.trim()) {
        params.append('search', search.trim())
      }

      const response = await fetch(`/api/borrowers?${params.toString()}`)
      if (!response.ok) {
        throw new Error('Failed to fetch borrowers')
      }
      return response.json()
    },
  })
}

