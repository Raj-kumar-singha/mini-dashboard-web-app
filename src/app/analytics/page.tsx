'use client'

import { useAnalytics } from '@/hooks/useAnalytics'
import { AnalyticsCharts } from '@/components/AnalyticsCharts'
import { AnalyticsCards } from '@/components/AnalyticsCards'
import { FaCircleXmark } from 'react-icons/fa6'

export default function AnalyticsPage() {
  const { data, isLoading, error } = useAnalytics()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-4xl font-bold mb-2 text-base-content">Analytics</h1>
        <p className="text-base-content/70">
          Key metrics and insights for collections performance
        </p>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-12">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      ) : error ? (
        <div className="alert alert-error">
          <FaCircleXmark className="h-6 w-6 shrink-0" />
          <span>Error loading analytics. Please try again.</span>
        </div>
      ) : data ? (
        <>
          <AnalyticsCards data={data} />
          <div className="mt-6">
            <AnalyticsCharts data={data} />
          </div>
        </>
      ) : null}
    </div>
  )
}

