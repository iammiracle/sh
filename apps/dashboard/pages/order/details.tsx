
import Head from 'next/head'

import MainLayout from '@/components/Layout/Main'
import { useAppSelector } from '@/redux/hooks/hooks'
import OrderDetailsContainer from '@/components/Orders/Details/Containers'

const OrderDetails = () => {

  const { businessName } = useAppSelector((state) => state.business.business)

  

  return (
    <MainLayout>
      <Head>
        <title>Order Details | {businessName}</title>
      </Head>
      <OrderDetailsContainer />
    </MainLayout>
  )
}

export default OrderDetails
