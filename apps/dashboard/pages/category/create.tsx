import Head from 'next/head'
import CategoryContainer from '@/components/Products/Categories/Create'
import MainLayout from '@/components/Layout/Main'
import { useAppSelector } from '@/redux/hooks/hooks'

const Create = () => {
  const {businessName} = useAppSelector(state=>state.business.business)

  return (
    <MainLayout>
      <Head>
        <title>Create Category | {businessName}</title>
      </Head>
      <div className="mx-auto w-full px-7">
        <CategoryContainer />
      </div>
    </MainLayout>
  )
}

export default Create
