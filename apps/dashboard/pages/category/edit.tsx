import Head from 'next/head'
import CategoryContainer from '@/components/Products/Categories/Update'
import MainLayout from '@/components/Layout/Main'
import { useAppSelector } from '@/redux/hooks/hooks'

const Update = () => {
  const { businessName } = useAppSelector((state) => state.business.business)

  return (
    <MainLayout>
      <Head>
        <title>Update Category | {businessName}</title>
      </Head>
      <div className="mx-auto w-full px-7">
        <CategoryContainer />
      </div>
    </MainLayout>
  )
}

export default Update
