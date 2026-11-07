import Head from 'next/head'
import MainLayout from '@/components/Layout/Main'
import UserDetails from '@/components/Users/Details/Containers'
import { useAppSelector } from '@/redux/hooks/hooks'

const Details = () => {
  const {businessName} = useAppSelector(state=>state.business.business)

  return (
    <MainLayout>
      <Head>
        <title>User Details | {businessName}</title>
      </Head>
      <UserDetails />
    </MainLayout>
  )
}

export default Details
