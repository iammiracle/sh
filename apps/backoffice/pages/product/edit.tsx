import Head from 'next/head'
import UpdateContainer from '@/components/Products/Products/Update'
import MainLayout from '@/components/Layout/Main'
import { useAppSelector } from '@/redux/hooks/hooks'

const Update = () => {
  const { businessName } = useAppSelector((state) => state.business.business)

  return (
    <MainLayout>
      <Head>
        <title>Update Product | {businessName}</title>
      </Head>

      <div className="mx-auto w-full px-7">
        <UpdateContainer />
      </div>
    </MainLayout>
  )
}

export default Update
