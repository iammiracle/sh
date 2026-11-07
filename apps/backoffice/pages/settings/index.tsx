import Head from 'next/head'
import MainLayout from '@/components/Layout/Main'
import SettingsHome from '@/components/Settings/Home/Home'
import { useAppSelector } from '@/redux/hooks/hooks'

const Settings = () => {
  const { businessName } = useAppSelector((state) => state.business.business)

  return (
    <MainLayout>
      <Head>
        <title>Settings  | {businessName}</title>
      </Head>
      <SettingsHome />
    </MainLayout>
  )
}

export default Settings
