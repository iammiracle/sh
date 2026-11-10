import React from 'react'
import TextInput from '@/components/Common/TextInput'
import Address from '@/components/Common/Address/Address'
import { IAddress } from '@/redux/constants'

interface Props {
  street: string
  city: string
  state: string
  country: string
  postalCode: string
  handleUpdate: (fieldName: string, value: string) => void
  loading: boolean
  handleSave: () => void
  handleSaveGoogleAddress: (address: IAddress) => void
}

const StoreAddress = ({
  city,
  country,
  handleSaveGoogleAddress,
  handleSave,
  handleUpdate,
  loading,
  postalCode,
  state,
  street
}: Props) => {
  return (
    <div className="settings__tab cm-border-left">
      <div className="">
        <label className="settings__tab__label">Store Address</label>
        <p className="font-xs ">
          This address will appear on your invoices. You can edit the address
          used to calculate shipping rates in your shipping settings.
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
          ADDRESSES INFO
        </h6>
      </div>
      <div className="settings__tab__form ">
        <Address
          streetAddress={true}
          streetValue={street}
          setParentAddress={handleSaveGoogleAddress}
        />
      </div>
      {/* <div className="settings__store__address mt-7">
        <div>
          <TextInput
            labelTitle="Street"
            name="street"
            value={street || ''}
            onChange={() => {
              dispatch(
                updateBusinessField({
                  fieldName: 'street',
                  value: e.target.value as string
                })
              )
            }}
          />
        </div>
        <div>
          <TextInput
            labelTitle="Appartment, suite, etc (optional)"
            name="suite"
            value={suite || ''}
            onChange={() => {
              dispatch(
                updateBusinessField({
                  fieldName: 'suite',
                  value: e.target.value as string
                })
              )
            }}
          />
        </div>
      </div> */}

      <div className="settings__tab__form">
        <div>
          <TextInput
            labelTitle="City"
            name="city"
            value={city}
            onChange={(e) => {
              handleUpdate('city', e.target.value as string)
            }}
          />
        </div>
        <div>
          <TextInput
            labelTitle="Postal / Zip code"
            name="postalCode"
            value={postalCode}
            onChange={(e) => {
              handleUpdate('zip', e.target.value as string)
            }}
          />
        </div>
      </div>

      <div className="settings__tab__form">
        <div>
          <TextInput
            labelTitle="Country"
            placeholder="Select your country"
            name="country"
            onChange={(e) => {
              handleUpdate('country', e.target.value as string)
            }}
            value={country}
          />
        </div>
        <div>
          <TextInput
            labelTitle="State"
            placeholder="Select your state"
            name="state"
            onChange={(e) => {
              handleUpdate('state', e.target.value as string)
            }}
            value={state}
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

export default StoreAddress
