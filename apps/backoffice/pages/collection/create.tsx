import Head from 'next/head'
import CollectionContainer from '@/components/Products/Collections/Create'
import MainLayout from '@/components/Layout/Main'
import { useAppSelector } from '@/redux/hooks/hooks'

const Create = () => {
  const {businessName} = useAppSelector(state=>state.business.business)

  return (
    <MainLayout>
      <Head>
        <title>Create Collection  | {businessName}</title>
      </Head>
      <div className="mx-auto w-full px-7 pb-5">
        <CollectionContainer />
      </div>
    </MainLayout>
  )
}

export default Create
