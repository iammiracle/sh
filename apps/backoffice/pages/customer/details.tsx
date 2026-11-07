import Head from 'next/head'

import MainLayout from '@/components/Layout/Main'
import { useAppSelector } from '@/redux/hooks/hooks'
import DetailsContainer from '@/components/Customers/Details/Containers'

const CustomerDetails = () => {
  const { businessName } = useAppSelector((state) => state.business.business)

  return (
    <MainLayout>
      <Head>
        <title>Customer Details | {businessName}</title>
      </Head>
      <>
        <DetailsContainer />
      </>
    </MainLayout>
  )
}

export default CustomerDetails
