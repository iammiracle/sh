import TextInput from '@/components/Common/TextInput'
import React from 'react'

interface Props {
  twitterUrl: string
  facebookUrl: String
  instagramUrl: string
  youtubeUrl: string
  tiktokUrl: string
  whatsappUrl: string
  loading: boolean

  handleUpdate: (fieldName: string, value: string) => void
  handleSave: () => void
}

const Socials = ({
  facebookUrl,
  instagramUrl,
  loading,

  tiktokUrl,
  twitterUrl,
  whatsappUrl,
  youtubeUrl,
  handleSave,
  handleUpdate
}: Props) => {
  return (
    <div className="settings__tab cm-border-left">
      <div className="">
        <label className="settings__tab__label">Store Socials</label>
        <p className="font-xs ">
          Your customers will use this info to contact you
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
          SOCIALS INFO
        </h6>
      </div>

      <div className="settings__tab__form ">
        <div>
          <TextInput
            labelTitle="Twitter"
            name="twitterlink"
            placeholder="Enter Twitter link"
            value={twitterUrl as string}
            onChange={(e) => {
              handleUpdate('twitterUrl', e.target.value as string)
            }}
          />
        </div>
        <div>
          <TextInput
            labelTitle="Instagram"
            name="instagramlink"
            placeholder="Enter instagram link"
            value={instagramUrl as string}
            onChange={(e) => {
              handleUpdate('instagramUrl', e.target.value as string)
            }}
          />
        </div>
      </div>

      <div className="settings__tab__form ">
        <div>
          <TextInput
            labelTitle="Facebook"
            placeholder="Enter facebook link"
            name="facebookLink"
            onChange={(e) => {
              handleUpdate('facebookUrl', e.target.value as string)
            }}
            value={facebookUrl as string}
          />
        </div>
        <div>
          <TextInput
            labelTitle="Youtube"
            name="youtubeLink"
            onChange={(e) => {
              handleUpdate('youtubeUrl', e.target.value as string)
            }}
            value={youtubeUrl || ''}
            placeholder="Enter youtube link"
          />
        </div>
      </div>
      <div className="settings__tab__form ">
        <div>
          <TextInput
            labelTitle="TikTok"
            placeholder="Enter tiktok link"
            name="tiktokLink"
            onChange={(e) => {
              handleUpdate('tiktokUrl', e.target.value as string)
            }}
            value={tiktokUrl || ''}
          />
        </div>
        <div>
          <TextInput
            labelTitle="Whatsapp"
            type={'text'}
            name="whatsappLink"
            onChange={(e) => {
              handleUpdate('whatsappUrl', e.target.value as string)
            }}
            value={whatsappUrl}
            placeholder="Enter whatsapp number"
          />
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

export default Socials
