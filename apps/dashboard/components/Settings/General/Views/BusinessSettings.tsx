import TextInput from '@/components/Common/TextInput'
import React from 'react'

interface Props {
  name: string
  email: string
  phoneNumber: string
  handleUpdate: (fieldName: string, value: string) => void
  handleSave: () => void
  loading: boolean
  openingHours: string
  closingHours: string
  currency: string
}

const BusinessSettings = ({
  handleSave,
  handleUpdate,
  loading,
  email,
  currency,
  name,
  phoneNumber
}: Props) => {
  return (
    <div className="settings__tab cm-border-left">
      <div className="">
        <label className="settings__tab__label">Store Details</label>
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
          BUSINESS INFO
        </h6>
      </div>

      <div className="settings__tab__form ">
        <div>
          <TextInput
            labelTitle="Business Name"
            name="businessName"
            placeholder="Enter business name"
            value={name}
            onChange={(e) => {
              handleUpdate('businessName', e.target.value)
            }}
          />
        </div>
        <div>
          <TextInput
            labelTitle="Business email"
            name="businessEmail"
            placeholder="Enter business Email"
            value={email}
            onChange={(e) => {
              handleUpdate('businessEmail', e.target.value)
            }}
          />
        </div>
      </div>

      <div className="settings__tab__form ">
        <div>
          <TextInput
            labelTitle="Phone"
            placeholder="Enter business phoneNumber"
            name="phoneNumber"
            onChange={(e) => {
              handleUpdate('phoneNumber', e.target.value)
            }}
            value={phoneNumber}
          />
        </div>
        <div>
          <TextInput
            labelTitle="Business URL"
            disabled={true}
            name="businessUrl"
            onChange={() => {}}
            value={location.host}
          />
        </div>
      </div>
      <div className="settings__tab__form">
        <div className="">
          <TextInput
            labelTitle="Currency"
            onChange={() => {}}
            disabled={true}
            name="currency"
            value={currency}
          />

          {/* <SelectInput
            options={currencyFormatter(CurrencyList.getAll('en_US'))}
            labelTitle="Store Currency"
            name="currency"
            value={
              currencyFormatter(CurrencyList.getAll('en_US')).filter(
                (currencyy) => currencyy.value === 'KES'
              )[0].value
            }
            
            placeholder={'Euro (EUR)'}
            // value={city || ''}
            onChange={() => {
              // dispatch(
              //   updateBusinessField({
              //     fieldName: 'city',
              //     value: e.target.value as string
              //   })
              // )
            }}
          /> */}
        </div>
        <div></div>
      </div>
      {/* <div className="settings__tab__form ">
        <div>
          <TextInput
            labelTitle="Opening hours"
            placeholder="Enter store opening hours"
            name="openingHours"
            type={'time'}
            onChange={(e) => {
              handleUpdate('openingHours', e.target.value)
            }}
            value={openingHours}
          />
        </div>
        <div>
          <TextInput
            labelTitle="Closing hours"
            name="closingHours"
            type={'time'}
            onChange={(e) => {
              handleUpdate('closingHours', e.target.value)
            }}
            value={closingHours}
          />
        </div>
      </div> */}
      <div className="settings__tab__btn  ">
        <button disabled={loading} onClick={handleSave} className="">
          Save
        </button>
      </div>
    </div>
  )
}

export default BusinessSettings
