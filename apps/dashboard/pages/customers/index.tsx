import Head from 'next/head'
import MainLayout from '@/components/Layout/Main'
import CustomersList from '@/components/Customers/List/Containers'
import { useAppSelector } from '@/redux/hooks/hooks'

const Customers = () => {
  const { businessName } = useAppSelector((state) => state.business.business)

  return (
    <MainLayout>
      <Head>
        <title>Customers | {businessName} </title>
      </Head>
      <CustomersList />
    </MainLayout>
  )
}

export default Customers
