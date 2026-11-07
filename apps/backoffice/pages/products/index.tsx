import Head from 'next/head'
import ProductsContainer from '@/components/Products/Products/All/Products/Products'
import MainLayout from '@/components/Layout/Main'
import { useAppSelector } from '@/redux/hooks/hooks'

const Products = () => {
  const { businessName } = useAppSelector((state) => state.business.business)

  return (
    <MainLayout>
      <Head>
        <title>Products | {businessName}</title>
      </Head>
      <div className="pt-6 px-7">
        <ProductsContainer />
      </div>
    </MainLayout>
  )
}

export default Products
