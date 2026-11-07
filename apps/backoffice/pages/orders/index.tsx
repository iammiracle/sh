import Head from 'next/head'
import MainLayout from '@/components/Layout/Main'

import { useAppSelector } from '@/redux/hooks/hooks'
import SalesContainer from '@/components/Orders/Sales/Containers'

const Orders = () => {
  const { businessName } = useAppSelector((state) => state.business.business)

  return (
    <MainLayout>
      <Head>
        <title>Orders | {businessName}</title>
      </Head>
      <SalesContainer />
    </MainLayout>
  )
}

export default Orders
