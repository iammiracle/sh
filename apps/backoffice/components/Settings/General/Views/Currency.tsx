import TextInput from '@/components/Common/TextInput'
import React from 'react'
// import CurrencyList from 'currency-list'

// const currencyFormatter = (currency: any) => {
//   if (!currency) return []

//   const values = []

//   for (const val in currency as any) {
//     if (currency[val].name && currency[val].code)
//       values.push({
//         label: currency[val].name,
//         value: currency[val].code
//       })
//   }

//   return values
// }

interface Props {
  currency: string
}

const Currency = ({ currency }: Props) => {
  return (
    <div className="settings__tab cm-border-left">
      <div className="">
        <label className="settings__tab__label">Store currency</label>
        <p className="font-xs ">
          Customers use this currency to buy your products. It can only be
          changed before you’ve made your first sale. To change your payout
          currency, go to payment settings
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
          BASIC INFO
        </h6>
      </div>

      <div className="settings__tab__form">
        <div className="max-w-[70%]">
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
      </div>
    </div>
  )
}

export default Currency
