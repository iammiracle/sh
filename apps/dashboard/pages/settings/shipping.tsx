import Head from 'next/head'
import MainLayout from '@/components/Layout/Main'
import { useAppSelector } from '@/redux/hooks/hooks'
import ShippingContainer from '@/components/Settings/Shipping/Containers'

const ShippingSettings = () => {
  const { businessName } = useAppSelector((state) => state.business.business)

  return (
    <MainLayout>
      <Head>
        <title>Shipping Settings | {businessName}</title>
      </Head>
      <ShippingContainer />
    </MainLayout>
  )
}

export default ShippingSettings
