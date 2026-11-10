import ImageUpload from '@/components/Common/ImageUpload'
import ImageView from '@/components/Common/ImageView'
import { ISiteSettings } from '@/redux/types/business'
import { Image } from '@/redux/types/common'
import React from 'react'
import { HexColorPicker } from 'react-colorful'

interface Props {
  siteSettings: ISiteSettings
  handleUpdate: (fieldName: string, value: Image | string) => void

  handleRemoveImage: (fieldName: 'banner' | 'favicon' | 'logo') => void
  loading: boolean
  handleSave: () => void
}

const SiteSettings = ({
  siteSettings,
  handleSave,
  loading,
  handleUpdate,

  handleRemoveImage
}: Props) => {
  return (
    <div className="settings__tab cm-border-left">
      <div className="">
        <label className="settings__tab__label">Site Settings</label>
        <p className="font-xs ">
          This customizes styles and media for the store.
        </p>
      </div>
      <div className="settings__tab__header ">
        <h6
          className="font-xs"
          style={{
            fontSize: '11.6px',
            color: '#848B95'
          }}
        >
          SITE INFO
        </h6>
      </div>

      <div className="flex ">
        <div className="settings__tab__media ">
          <div className="mr-7  h-[230px]">
            <label className="" htmlFor="Logo">
              Business logo
            </label>
            {(siteSettings.logo && siteSettings.logo.url.length !== 0) || (
              <div className="min-w-[250px] w-[250px]">
                <ImageUpload
                  addImage={(image) => {
                    handleUpdate('logo', image)
                  }}
                  images={
                    siteSettings.logo && siteSettings.logo.url.length !== 0
                      ? [siteSettings.logo]
                      : []
                  }
                  maxCount={1}
                />
              </div>
            )}
            {siteSettings.logo && siteSettings.logo.url.length !== 0 && (
              <span className="w-[250px]">
                <ImageView
                  maxWidth={true}
                  removeImage={() => {
                    handleRemoveImage('logo')
                  }}
                  name={'logo'}
                  src={siteSettings.logo.url}
                />
              </span>
            )}
          </div>
          <div className="max-[500px]:mt-7  h-[230px] ">
            <label htmlFor="Favicon">Business Favicon</label>
            {(siteSettings.favicon &&
              siteSettings.favicon.url.length !== 0) || (
              <span className="w-[250px]  ">
                <ImageUpload
                  addImage={(image: Image) => {
                    handleUpdate('favicon', image)
                  }}
                  images={
                    siteSettings.favicon &&
                    siteSettings.favicon.url.length !== 0
                      ? [siteSettings.favicon]
                      : []
                  }
                  maxCount={1}
                />
              </span>
            )}
            {siteSettings.favicon && siteSettings.favicon.url.length !== 0 && (
              <span className="w-[250px] h-[230px]">
                <ImageView
                  maxWidth={true}
                  removeImage={() => {
                    handleRemoveImage('favicon')
                  }}
                  name={'favicon'}
                  src={siteSettings.favicon.url}
                />
              </span>
            )}
          </div>
          <div>
            <label htmlFor="theme" style={{ color: siteSettings.brandColor }}>
              Store Brand color
            </label>
            <HexColorPicker
              color={siteSettings.brandColor}
              onChange={(e) => handleUpdate('brandColor', e)}
            />
          </div>
        </div>
      </div>
      <div
        className=" settings__tab__media "
        style={{ marginTop: '50px', gap: '50px' }}
      >
        <div>
          <label htmlFor="Favicon">Business Banner</label>
          {(siteSettings.bannerImage &&
            siteSettings.bannerImage.url.length !== 0) || (
            <span className="w-[250px]">
              <ImageUpload
                addImage={(image) => {
                  handleUpdate('bannerImage', image)
                }}
                images={
                  siteSettings.bannerImage &&
                  siteSettings.bannerImage.url.length !== 0
                    ? [siteSettings.bannerImage]
                    : []
                }
                maxCount={1}
              />
            </span>
          )}
          {siteSettings.bannerImage &&
            siteSettings.bannerImage.url.length !== 0 && (
              <span className="w-[250px]">
                <ImageView
                  maxWidth={true}
                  removeImage={() => {
                    handleRemoveImage('banner')
                  }}
                  name={'banenrImage'}
                  src={siteSettings.bannerImage.url}
                />
              </span>
            )}
        </div>
      </div>
      <div className="settings__tab__btn  ">
        <button disabled={loading} onClick={handleSave} className="">
          Save
        </button>
      </div>
    </div>
  )
}

export default SiteSettings
