import Head from 'next/head'
import CollectionsContainer from '@/components/Products/Collections/List/Containers'
import MainLayout from '@/components/Layout/Main'
import { useAppSelector } from '@/redux/hooks/hooks'

const Collections = () => {
  const { businessName } = useAppSelector((state) => state.business.business)

  return (
    <MainLayout>
      <Head>
        <title>Collections | {businessName}</title>
      </Head>
      <div className="mx-auto w-full px-7 pb-5">
        <CollectionsContainer />
      </div>
    </MainLayout>
  )
}

export default Collections
