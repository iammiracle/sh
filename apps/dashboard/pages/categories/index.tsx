import Head from 'next/head'
import MainLayout from '@/components/Layout/Main'
import CategoriesContainer from '@/components/Products/Categories/List/Containers'
import { useAppSelector } from '@/redux/hooks/hooks'

const Categories = () => {
  const { businessName } = useAppSelector((state) => state.business.business)

  return (
    <MainLayout>
      <Head>
        <title>Categories | {businessName}</title>
      </Head>
      <div className="px-6 py-7">
        <CategoriesContainer />
      </div>
    </MainLayout>
  )
}

export default Categories
