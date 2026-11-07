import dynamic from 'next/dynamic'
import React from 'react'
import Header from './Header'

const SalesChart = dynamic(() => import('./Chart/Sales'), {
  ssr: false
})

const OrdersChart = dynamic(() => import('./Chart/Orders'), {
  ssr: false
})

const VisitorsChart = dynamic(() => import('./Chart/Visitors'), {
  ssr: false
})

const RecentOrders = dynamic(() => import('./RecentOrders/Index'), {
  ssr: false
})

const Index = () => {
  return (
    <div className="mx-auto w-full">
      <div className="w-full">
        <div className="w-full px-7 py-12 pt-6">
          <Header />
          <div className="flex flex-col lg:flex-row mt-6">
            <div className="lg:w-[60%]">
              <SalesChart />
            </div>
            <div className="lg:w-[40%] lg:pl-4 mt-5 lg:mt-0">
              <OrdersChart />
              <VisitorsChart />
            </div>
          </div>
          <RecentOrders />
        </div>
      </div>
    </div>
  )
}

export default Index
