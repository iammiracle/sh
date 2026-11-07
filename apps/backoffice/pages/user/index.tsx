import Head from 'next/head'
import MainLayout from '@/components/Layout/Main'
import UserList from '@/components/Users/List'
import { useAppSelector } from '@/redux/hooks/hooks'

const User = () => {
  const { businessName } = useAppSelector((state) => state.business.business)

  return (
    <MainLayout>
      <Head>
        <title>Users | {businessName}</title>
      </Head>
      <UserList />
    </MainLayout>
  )
}

export default User
