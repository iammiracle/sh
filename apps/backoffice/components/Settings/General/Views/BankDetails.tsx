import TextInput from '@/components/Common/TextInput'
import { IBankDetails } from '@/redux/types/business'
import React from 'react'
import SelectInput from '@/components/Common/SelectInput'

interface Props {
  data: IBankDetails

  handleUpdate: (fieldName: string, value: string) => void
  loading: boolean
  handleSave: () => void
  bankOptions: { label: string; value: string }[]
}

const BankDetails = ({
  data,
  handleSave,
  bankOptions,
  handleUpdate,
  loading
}: Props) => {
  return (
    <div className="settings__tab cm-border-left">
      <div className="">
        <label className="settings__tab__label">Bank Details</label>
        <p className="font-xs ">
          This details will be used to send funds to you after a buyer purchases
          a product.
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
          BANK INFO
        </h6>
      </div>

      <div className="settings__tab__form">
        <div>
          <TextInput
            labelTitle="Account number"
            name="bankCard"
            placeholder="Enter bank account number"
            value={data.accountNumber}
            onChange={(e) => {
              handleUpdate('accountNumber', e.target.value)
            }}
          />
        </div>
        <div>
          <SelectInput
            options={bankOptions}
            labelTitle="Bank Name"
            name="bankName"
            value={data.accountBankName}
            placeholder={'Select your bank'}
            onChange={(e) => {
              handleUpdate('bankName', e.value)
            }}
          />
        </div>
      </div>

      <div className="settings__tab__form">
        <div>
          <TextInput
            placeholder="Enter account holder name"
            labelTitle="Account Holder"
            name="cardName"
            value={data.accountHolderName}
            disabled={true}
            onChange={() => {}}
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

export default BankDetails
