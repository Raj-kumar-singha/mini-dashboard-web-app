import { Borrower } from '@/types/borrower'
import borrowersData from '@/data/borrowers.json'

// Shared data store - ensures all API routes use the same data
// This prevents mismatches when clicking on borrowers
// Data is loaded from JSON file for consistency
let cachedBorrowers: Borrower[] | null = null

export function getBorrowersData(): Borrower[] {
  if (!cachedBorrowers) {
    // Load data from JSON file - ensures consistent data across all API calls
    cachedBorrowers = borrowersData as Borrower[]
  }
  return cachedBorrowers
}

