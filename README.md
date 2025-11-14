# E-Solve Collections Dashboard

A modern loan management dashboard built with Next.js for tracking borrower accounts, loan statuses, and collection analytics.

## Features

### Dashboard Page
- **Paginated Data Table** with server-side pagination (10 items per page)
- **Searchable** across Customer Name, Loan ID, and Email
- **Sortable Columns**: Customer Name, Amount Due, Due Date
- **Required Fields**: Customer Name, Loan ID, Status, Amount Due, Due Date
- **Responsive Design** for mobile and desktop

### Analytics Page
- **Key Metrics Cards**: Total Borrowers, Overdue Percentage, Total Recovered, Total Amount Due
- **Pie Chart**: Loan status distribution with overdue percentage
- **Bar Chart**: Monthly recovery trends (last 6 months)
- All data calculated from JSON source

### Borrower Detail Modal
- **Click-to-View**: Click any table row to open detailed modal
- **Real-time Status Updates**: Simulates status changes every 3 seconds for `payment_in_progress` status
- **Comprehensive Details**: Personal info, loan details, payment history, recovery progress
- **Smart Status Handling**: Only payment-related statuses update in real-time

## 🛠️ Tech Stack

- **Next.js 14** (App Router) - Server-side rendering & API routes
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS + DaisyUI** - Styling & components
- **React Query** - State management & data fetching
- **Recharts** - Data visualization
- **date-fns** - Date formatting

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── borrowers/          # API routes (list & single)
│   │   └── analytics/          # Analytics API
│   ├── analytics/              # Analytics page
│   ├── page.tsx                # Dashboard page
│   ├── layout.tsx              # Root layout
│   └── providers.tsx           # React Query provider
├── components/
│   ├── BorrowerTable.tsx       # Data table with sorting
│   ├── BorrowerModal.tsx       # Detail modal with real-time updates
│   ├── AnalyticsCharts.tsx    # Pie & Bar charts
│   ├── AnalyticsCards.tsx     # Metric cards
│   ├── Pagination.tsx          # Pagination controls
│   ├── Navigation.tsx          # Nav bar with dark mode toggle
│   └── ThemeProvider.tsx       # Theme context
├── hooks/
│   ├── useBorrowers.ts         # Fetch borrowers list
│   ├── useBorrower.ts          # Fetch single borrower
│   └── useAnalytics.ts         # Fetch analytics data
├── data/
│   └── borrowers.json          # JSON data source
├── lib/
│   ├── mockDataStore.ts        # Data loader from JSON
│   └── mockData.ts             # Analytics calculations
└── types/
    └── borrower.ts             # TypeScript interfaces
```

## 🔌 API Endpoints

- `GET /api/borrowers` - Paginated borrowers
  - Query: `page`, `limit`, `search`, `sortBy`, `sortOrder`
- `GET /api/borrowers/[id]` - Single borrower details
- `GET /api/analytics` - Analytics metrics & charts data

## Key Implementation Details

- **Data Source**: All data from `borrowers.json` - no random generation
- **Server-Side Processing**: Pagination, filtering, and sorting handled in API routes
- **Real-time Simulation**: Status updates only for `payment_in_progress` status
- **Responsive**: Mobile-first design with Tailwind breakpoints
- **Dark Mode**: Theme toggle with localStorage persistence

## Dependencies

**Core:**
- next@14.2.0
- react@18.3.0
- @tanstack/react-query@5.28.0
- recharts@2.12.0
- date-fns@3.3.1
- react-icons@5.2.1

**Dev:**
- typescript@5.3.0
- tailwindcss@3.4.1
- daisyui@4.6.0