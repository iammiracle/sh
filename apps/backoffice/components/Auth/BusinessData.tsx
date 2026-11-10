import { StoreType, useGetstoreLazyQuery } from '@/graphql/generated/schema'
import { businessDefaultValues } from '@/redux/business/business.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import React, { useEffect, useRef } from 'react'
import Message from '../Common/Message'

const BusinessData = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useAppDispatch()
  /**
   * Fetch business data
   */

  const { businessName } = useAppSelector((state) => state.business.business)
  const [fetchTenant] = useGetstoreLazyQuery({
    onCompleted: ({ getStoreInfo }) => {
      if (getStoreInfo) {
        /**
         * Store the data in session storage
         */

        sessionStorage.setItem('store:business', JSON.stringify(getStoreInfo))
      }
    },
    onError: () => {
      Message.error('An error occurred. Check your network and try again')
    }
  })

  /**
   * Check if business is present in the session
   */

  const getBusiness = async (): Promise<Partial<StoreType> | null> => {
    const data = sessionStorage.getItem('store:business')
    if (data) {
      const business: StoreType = JSON.parse(data)
      return business
    } else {
      const { data } = await fetchTenant()

      if (data?.getStoreInfo) {
        return data.getStoreInfo
      }
    }
    return null
  }

  //    Run useEffect once
  const ref = useRef(true)

  useEffect(() => {
    if (!businessName && ref.current) {
      getBusiness().then((business) => {
        if (business) {
          dispatch(
            businessDefaultValues({
              address: {
                street: business?.street || '',
                zip: business?.postalZipCode || '',
                city: business?.city || '',
                country: business?.country?.name || '',
                state: business.state || ''
              },
              timezone: {
                timezone: business?.timezone || ''
              },
              business: {
                businessName: business?.businessName || '',
                currency: business?.storeCurrency || '',
                id: business?.id || '',
                phoneNumber: business?.phoneNumber || '',
                uuid: business?.uuid || '',
                businessEmail: business?.businessEmail || '',
                closingHours: business?.closingHour || '',
                openingHours: business?.openingHour || ''
              },
              sitesettings: {
                logo: {
                  url: business?.imagekitLogoUrl || '',
                  name: business?.imagekitLogoUrl || ''
                },
                favicon: {
                  url: business?.imagekitFaviconUrl || '',
                  name: business?.imagekitFaviconUrl || ''
                },
                brandColor: business.brandColor || '',
                bannerImage: {
                  url: business?.homepageBannerImagekitUrl || '',
                  name: business?.homepageBannerImagekitUrl || ''
                }
              },
              socials: {
                facebookUrl: business?.facebookUrl || '',
                instagramUrl: business?.instagramUrl || '',
                whatsappUrl: business?.whatsappUrl || '',

                youtubeUrl: business?.youtubeUrl || '',
                tiktokUrl: business?.tiktokUrl || '',
                twitterUrl: business?.twitterUrl || ''
              },
              bankDetails: {
                accountBankCode: '',
                accountNumber: '',
                accountBankName: '',
                accountCountry: '',
                accountCurrency: '',
                accountHolderName: '',
                uuid: ''
              }
            })
          )
        } else {
          Message.error('An error occurred. Check your network and try again')
          location.href = (process.env.NEXT_PUBLIC_AUTH_URL as string) + '/login'
        }
      })
    }
    return () => {
      ref.current = false
    }
  }, [businessName])
  return <div>{children}</div>
}

export default BusinessData
