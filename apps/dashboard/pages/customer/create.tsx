import Head from 'next/head'
import CreateContainer from '@/components/Customers/Edit/Containers'
import MainLayout from '@/components/Layout/Main'
import { useAppSelector } from '@/redux/hooks/hooks'

const Create = () => {
  const { businessName } = useAppSelector((state) => state.business.business)

  return (
    <MainLayout>
      <Head>
        <title>Create Customer | {businessName}</title>
      </Head>
      <div className="mx-auto w-full px-7">
        <CreateContainer />
      </div>
    </MainLayout>
  )
}

export default Create
