import Head from 'next/head'
import CollectionsContainer from '@/components/Products/Collections/Update'
import MainLayout from '@/components/Layout/Main'
import { useAppSelector } from '@/redux/hooks/hooks'

const Edit = () => {
  const {businessName} = useAppSelector(state=>state.business.business)

  return (
    <MainLayout>
      <Head>
        <title>Update Collection | {businessName}</title>
      </Head>
      <div className="mx-auto w-full px-7">
        <CollectionsContainer />
      </div>
    </MainLayout>
  )
}

export default Edit
