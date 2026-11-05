import Message from '@/components/Common/Message'
import { useUpdatestoreMutation } from '@/graphql/generated/schema'
import { IAddress } from '@/redux/constants'
import { useAppSelector } from '@/redux/hooks/hooks'
import {
  IBusiness,
  ISiteSettings,
  ISocials,
  ITimezone
} from '@/redux/types/business'
import { getImageFileFromURL } from '@/utils/getImage'
import handleImageName from '@/utils/getImageName'
import { useEffect } from 'react'

export const useUpdateStore = () => {
  const { businessName, uuid } = useAppSelector(
    (state) => state.business.business
  )

  const [updateStore, { loading }] = useUpdatestoreMutation({
    context: { clientName: 'public' },
    onError: (error) => {
      Message.error(error.message)
    },
    onCompleted: (data) => {
      if (data.updateStore?.errors) {
        Message.error(data.updateStore.errors[0]?.messages as string)
      }
      if (data.updateStore?.ok) {
        Message.success('Business updated successfully!')
      }

      // dispatch(clearBusinessEditState())
      /**
       * Remove business session from sessionStorage so as the new update is loaded automatically.
       */
      sessionStorage.removeItem('store:business')
    }
  })

  useEffect(() => {
    if (loading) {
      Message.loading('Updating business', 'updateBusinessLoader')
    } else {
      Message.destroy('updateBusinessLoader')
    }
  }, [loading])

  const updateStoreFunc = async (
    values: Partial<updateFields>
  ): Promise<boolean> => {
    const { data } = await updateStore({
      variables: {
        storeId: uuid as string,
        input: {
          country: values?.country,
          city: values?.city,
          phoneNumber: values?.phoneNumber,
          postalZipCode: values?.zip,
          street: values?.street,
          storeCurrency: values?.currency,
          businessEmail: values?.businessEmail,
          timezone: values?.timezone,
          businessName: values?.businessName,
          homepageBanner:
            values?.bannerImage &&
            values?.bannerImage?.url.length !== 0 &&
            (await getImageFileFromURL(
              values?.bannerImage.url,
              handleImageName(
                values?.businessName
                  ? values?.businessName + '-bannerImage'
                  : businessName + '-bannerImage',
                values?.bannerImage?.name
              )
            )),
          favicon:
            values?.favicon &&
            values?.favicon?.url.length !== 0 &&
            (await getImageFileFromURL(
              values?.favicon.url,
              handleImageName(
                values?.businessName
                  ? values?.businessName + '-favicon'
                  : businessName + '-favicon',
                values?.favicon?.name
              )
            )),
          logo:
            values?.logo &&
            values?.logo.url.length !== 0 &&
            (await getImageFileFromURL(
              values?.logo.url,
              handleImageName(
                values?.businessName
                  ? values?.businessName + '-logo'
                  : businessName + '-logo',
                values?.logo?.name
              )
            )),
          state: values?.state,
          facebookUrl: values?.facebookUrl,
          instagramUrl: values?.instagramUrl,

          whatsappUrl: values?.whatsappUrl,
          youtubeUrl: values?.youtubeUrl,
          tiktokUrl: values?.tiktokUrl,
          twitterUrl: values?.twitterUrl,
          openingHour: values?.openingHours,
          closingHour: values?.closingHours,
          brandColor: values?.brandColor
        }
      }
    })

    if (data?.updateStore?.ok) {
      return true
    }
    return false
  }

  return { loading, updateStoreFunc }
}

type updateFields = ISiteSettings & ISocials & ITimezone & IAddress & IBusiness
