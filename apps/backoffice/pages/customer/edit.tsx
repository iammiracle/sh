import Head from 'next/head'
import EditContainer from '@/components/Customers/Edit/Containers'
import MainLayout from '@/components/Layout/Main'
import { useAppSelector } from '@/redux/hooks/hooks'

const EditCustomer = () => {
  const {businessName} = useAppSelector(state=>state.business.business)

  return (
    <MainLayout>
      <Head>
        <title>Edit Customer | {businessName}</title>
      </Head>
      <div className="mx-auto w-full px-7">
        <EditContainer />
      </div>
    </MainLayout>
  )
}

export default EditCustomer
