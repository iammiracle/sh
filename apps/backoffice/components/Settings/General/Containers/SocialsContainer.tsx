import { useUpdateStore } from '@/hooks/settings/updateStore'
import { updateBusinessMiniState } from '@/redux/business/business.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { ISocials } from '@/redux/types/business'
import React, { useState } from 'react'
import Socials from '../Views/Socials'

const SocialsContainer = () => {
  // Read data from redux
  const { socials } = useAppSelector((state) => state.business)

  //   Update values
  const [
    {
      facebookUrl,
      instagramUrl,

      tiktokUrl,
      twitterUrl,
      whatsappUrl,
      youtubeUrl,
      edited
    },
    setSocials
  ] = useState<Partial<ISocials>>({})
  const handleUpdate = (fieldName: string, value: string) => {
    setSocials((prev) => ({ ...prev, edited: true, [fieldName]: value }))
  }

  //   Save values
  const dispatch = useAppDispatch()
  const { updateStoreFunc, loading } = useUpdateStore()
  const handleSave = async () => {
    const success = await updateStoreFunc({
      facebookUrl,
      instagramUrl,

      tiktokUrl,
      twitterUrl,
      whatsappUrl: whatsappUrl,
      youtubeUrl
    })
    if (success) {
      dispatch(
        updateBusinessMiniState({
          ministate: 'socials',
          business: {
            socials: {
              facebookUrl: facebookUrl || socials.facebookUrl,
              instagramUrl: instagramUrl || socials.instagramUrl,
              twitterUrl: twitterUrl || socials.twitterUrl,
              youtubeUrl: youtubeUrl || socials.youtubeUrl,
              whatsappUrl: whatsappUrl || socials.whatsappUrl,
              tiktokUrl: tiktokUrl || socials.tiktokUrl
            }
          }
        })
      )
      setSocials({})
    }
  }

  return (
    <Socials
      loading={loading || !edited}
      facebookUrl={facebookUrl ?? socials.facebookUrl}
      instagramUrl={instagramUrl ?? socials.instagramUrl}
      twitterUrl={twitterUrl ?? socials.twitterUrl}
      youtubeUrl={youtubeUrl ?? socials.youtubeUrl}
      tiktokUrl={tiktokUrl ?? socials.tiktokUrl}
      whatsappUrl={whatsappUrl ?? socials.whatsappUrl}
      handleUpdate={handleUpdate}
      handleSave={handleSave}
    />
  )
}

export default SocialsContainer
