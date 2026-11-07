import Head from 'next/head'
import MainLayout from '@/components/Layout/Main'
import SettingsGeneralContainer from '@/components/Settings/General/Containers'
import { useAppSelector } from '@/redux/hooks/hooks'

const GeneralSettings = () => {
  const { businessName } = useAppSelector((state) => state.business.business)

  return (
    <MainLayout>
      <Head>
        <title>General Settings | {businessName}</title>
      </Head>
      <SettingsGeneralContainer />
    </MainLayout>
  )
}

export default GeneralSettings
