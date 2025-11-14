# E-Solve Collections Dashboard

A modern, enterprise-grade loan management dashboard built with Next.js for tracking borrower accounts, loan statuses, and collection analytics.

## Features

### Dashboard Page
- **Paginated Data Table** with server-side pagination (10 items per page)
- **Searchable** across Customer Name, Loan ID, and Email with real-time filtering
- **Sortable Columns**: Customer Name, Amount Due, Due Date with visual sort indicators
- **Required Fields**: Customer Name, Loan ID, Status, Amount Due, Due Date
- **Responsive Design**: 
  - Mobile: Card-based layout for optimal viewing
  - Tablet/Desktop: Full data table with all columns
- **Enterprise Pagination**: First/Last page navigation, page info display, responsive controls

### Analytics Page
- **Key Metrics Cards**: Total Borrowers, Overdue Percentage, Total Recovered, Total Amount Due
- **Pie Chart**: Interactive loan status distribution with overdue percentage
- **Bar Chart**: Monthly recovery trends (last 6 months) with tooltips
- **Data Accuracy**: All analytics calculated directly from JSON source (no random generation)

### Borrower Detail Modal
- **Click-to-View**: Click any table row or card to open detailed modal
- **Real-time Status Updates**: Simulates status changes every 3 seconds for `payment_in_progress` status only
- **Comprehensive Details**: Personal info, loan details, payment history, recovery progress bar
- **Smart Status Handling**: Only `payment_in_progress` status shows real-time updates indicator
- **Keyboard Support**: ESC key to close modal

### Additional Features
- **Fixed Navigation Bar**: Sticky header with responsive branding and navigation
- **Dark Mode Toggle**: Theme switcher with localStorage persistence
- **Loading States**: Skeleton loaders and spinners for better UX
- **Error Handling**: Comprehensive error states with user-friendly messages
- **Mobile-First Design**: Fully responsive from 320px to desktop

## Tech Stack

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
│   │   ├── borrowers/
│   │   │   ├── route.ts        # GET /api/borrowers (paginated list)
│   │   │   └── [id]/
│   │   │       └── route.ts    # GET /api/borrowers/[id] (single borrower)
│   │   └── analytics/
│   │       └── route.ts         # GET /api/analytics
│   ├── analytics/
│   │   └── page.tsx            # Analytics page
│   ├── page.tsx                # Dashboard page (home)
│   ├── layout.tsx              # Root layout with fixed navbar
│   ├── providers.tsx           # React Query & Theme providers
│   ├── globals.css             # Global styles & overflow fixes
│   └── favicon.ico             # App icon
├── components/
│   ├── BorrowerTable.tsx       # Responsive table (desktop) / cards (mobile)
│   ├── BorrowerModal.tsx       # Detail modal with real-time status updates
│   ├── AnalyticsCharts.tsx     # Pie & Bar charts (Recharts)
│   ├── AnalyticsCards.tsx      # Metric cards display
│   ├── Pagination.tsx          # Enterprise pagination with first/last
│   ├── Navigation.tsx          # Fixed navbar with dark mode toggle
│   └── ThemeProvider.tsx       # Theme context & localStorage
├── hooks/
│   ├── useBorrowers.ts         # Fetch paginated borrowers with filters
│   ├── useBorrower.ts          # Fetch single borrower by ID
│   └── useAnalytics.ts         # Fetch analytics data
├── data/
│   └── borrowers.json          # JSON data source (150+ borrowers)
├── lib/
│   ├── mockDataStore.ts        # Data loader from JSON file
│   └── mockData.ts             # Analytics calculations from JSON data
└── types/
    └── borrower.ts             # TypeScript interfaces & types
```

## 🔌 API Endpoints

- `GET /api/borrowers` - Paginated borrowers
  - Query: `page`, `limit`, `search`, `sortBy`, `sortOrder`
- `GET /api/borrowers/[id]` - Single borrower details
- `GET /api/analytics` - Analytics metrics & charts data

## Key Implementation Details

- **Data Source**: All data from `borrowers.json` - no random generation, 100% JSON-based
- **Server-Side Processing**: Pagination, filtering, and sorting handled in API routes for optimal performance
- **Real-time Simulation**: Status updates only for `payment_in_progress` status (cycles: Payment in Progress → Payment Received → Paid)
- **Responsive Design**: 
  - Mobile (< 768px): Card-based layout
  - Desktop (≥ 768px): Full data table
- **Fixed Navigation**: Sticky navbar with responsive branding (shows "E-Solve" on mobile, full name on desktop)
- **Enterprise Pagination**: First/Last buttons, page info, responsive controls (simplified on mobile)
- **Dark Mode**: Theme toggle with localStorage persistence and system preference detection
- **Status Badge Optimization**: Responsive text (shorter labels on tablet, full on desktop)
- **Overflow Protection**: Global CSS prevents horizontal scrolling on all screen sizes

## Dependencies

**Core:**
- `next@14.2.0` - Next.js framework with App Router
- `react@18.3.0` - React library
- `react-dom@18.3.0` - React DOM rendering
- `@tanstack/react-query@5.28.0` - Data fetching & state management
- `recharts@2.12.0` - Chart library for analytics
- `date-fns@3.3.1` - Date formatting utilities
- `react-icons@5.2.1` - Icon library

**Dev:**
- `typescript@5.3.0` - TypeScript compiler
- `tailwindcss@3.4.1` - Utility-first CSS framework
- `daisyui@4.6.0` - Tailwind CSS component library
- `postcss@8.4.35` - CSS post-processor
- `autoprefixer@10.4.17` - CSS vendor prefixer
- `eslint@8.56.0` - Code linting
- `eslint-config-next@14.2.0` - Next.js ESLint config

## Sripts

- `npm run dev` - Start development server (http://localhost:3000)
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint