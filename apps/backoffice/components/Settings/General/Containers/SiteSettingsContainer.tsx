import { useUpdateStore } from '@/hooks/settings/updateStore'
import { updateBusinessMiniState } from '@/redux/business/business.reducer'
import { useAppSelector } from '@/redux/hooks/hooks'
import { ISiteSettings } from '@/redux/types/business'
import { Image } from '@/redux/types/common'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import SiteSettings from '../Views/SiteSettings'

const SiteSettingsContainer = () => {
  // Read data from redux
  const { sitesettings } = useAppSelector((state) => state.business)
  const [{ bannerImage, brandColor, edited, favicon, logo }, setSitesettings] =
    useState<ISiteSettings>({
      logo: sitesettings.logo,
      favicon: sitesettings.favicon,
      bannerImage: sitesettings.bannerImage,
      brandColor: sitesettings.brandColor
    })

  // Update values
  const handleUpdate = (fieldName: string, value: Image | string) => {
    setSitesettings((prev) => ({ ...prev, [fieldName]: value, edited: true }))
  }

  // Remove image
  const dispatch = useDispatch()
  const handleRemoveImage = (fieldName: 'banner' | 'favicon' | 'logo') => {
    setSitesettings((prev) => ({
      ...prev,
      [fieldName]: undefined,
      edited: true
    }))
  }

  // Save
  const { loading, updateStoreFunc } = useUpdateStore()
  const handleSave = async () => {
    const success = await updateStoreFunc({
      bannerImage: bannerImage.url.startsWith('blob') ? bannerImage : undefined,
      brandColor,
      favicon: favicon.url.startsWith('blob') ? favicon : undefined,
      logo: logo.url.startsWith('blob') ? logo : undefined
    })
    if (success) {
      dispatch(
        updateBusinessMiniState({
          ministate: 'siteSettings',
          business: {
            sitesettings: {
              bannerImage,
              brandColor,
              favicon,
              logo
            }
          }
        })
      )
    }
  }

  return (
    <SiteSettings
      handleSave={handleSave}
      siteSettings={{
        bannerImage: bannerImage,
        brandColor: brandColor,
        favicon: favicon,
        logo: logo
      }}
      loading={loading || !edited}
      handleUpdate={handleUpdate}
      handleRemoveImage={handleRemoveImage}
    />
  )
}

export default SiteSettingsContainer
