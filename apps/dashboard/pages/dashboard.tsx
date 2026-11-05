import Head from 'next/head'

import MainLayout from '@/components/Layout/Main'
import { useAppSelector } from '@/redux/hooks/hooks'
import HomeContainer from '@/components/Home/Containers'

function Home() {
  const { businessName } = useAppSelector((state) => state.business.business)

  return (
    <MainLayout>
      <Head>
        <title>Dashboard | {businessName}</title>
      </Head>
      <div>
        <HomeContainer />
      </div>
    </MainLayout>
  )
}

export default Home
