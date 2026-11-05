import { useEffect, useState } from 'react'
import { useAppSelector, useAppDispatch } from '@/redux/hooks/hooks'
import TextInput from '@/components/Common/TextInput'

import {
  setCustomerEditableAddress,
  updateCustomerEditableAddress
} from '@/redux/customers/customers.reducer'
import Address from '@/components/Common/Address/Address'
import { IAddress } from '@/redux/constants'

const Location = () => {
  const dispatch = useAppDispatch()
  // const { countries } = useAppSelector((state) => state.config)
  const { editAddress, addresses } = useAppSelector(
    (state) => state.customers.customer
  )
  // useEffect(() => {
  //   if (countries.length === 0) {
  //     getLanguagesTimezonesCountries()
  //   }
  // }, [countries])

  // /**
  //  * Format country
  //  */
  // const [formattedCountry, setFormattedCountry] = useState<string>('')
  // useEffect(() => {
  //   if (
  //     countries.length !== 0 &&
  //     editAddress?.country &&
  //     editAddress?.country.length > 0
  //   ) {
  //     const index = countries.findIndex(
  //       (value) => value.code === editAddress?.country
  //     )
  //     if (index === -1) {
  //       setFormattedCountry(editAddress.country)
  //       return
  //     }

  //     setFormattedCountry(countries[index].name)
  //   }
  // }, [editAddress?.country, countries])

  // /**
  //  * Set states from the country input
  //  */

  // const [states, setStates] = useState<{ label: string; value: string }[]>([])
  // useEffect(() => {
  //   if (editAddress?.country && editAddress?.country.length > 0) {
  //     const list: string[] = getStates(editAddress?.country.toLowerCase()) || []
  //     list.length > 0 &&
  //       setStates(list.map((state) => ({ label: state, value: state })))
  //   }
  // }, [editAddress?.country])

  /**
   * Set default values
   */

  useEffect(() => {
    const primaryAddress =
      addresses?.filter(
        (address) => address.type?.toLowerCase() === 'billing'
      ) || []
    if (primaryAddress?.length > 0) {
      dispatch(setCustomerEditableAddress(primaryAddress[0]))
    }
  }, [addresses])

  /**
   * Set address from google
   */
  const [address, setAddress] = useState<IAddress>({})

  useEffect(() => {
    if (address && Object.keys(address).length > 0) {
      dispatch(
        updateCustomerEditableAddress({
          ...editAddress,
          ...address
        })
      )
    }
  }, [address])

  return (
    <div className="customer__location mt-5">
      <h3 className="customer__location__heading mb-10">Primary Address</h3>
      <div className="mb-6">
        <Address
          streetAddress={true}
          streetValue={editAddress?.street}
          setParentAddress={setAddress}
          type="billing"
        />
      </div>

      <div className="grid grid-cols-1 mid:grid-cols-2 gap-5 mb-6">
        <TextInput
          labelTitle="Zip / Postal Code"
          name="postalCode"
          onChange={(e: any) => {
            dispatch(
              updateCustomerEditableAddress({
                ...editAddress,
                zip: e.target.value
              })
            )
          }}
          value={editAddress?.zip as string}
          onBlur={() => {}}
        />
        <TextInput
          labelTitle="City"
          value={editAddress?.city}
          name="city"
          onChange={(e: any) => {
            dispatch(
              updateCustomerEditableAddress({
                ...editAddress,
                city: e.target.value
              })
            )
          }}
          onBlur={() => {}}
        />
      </div>
      <div className="grid grid-cols-1 mid:grid-cols-2 gap-5 mb-6">
        <TextInput
          labelTitle="Country"
          placeholder="Select your country"
          name="country"
          onChange={(e) => {
            dispatch(
              updateCustomerEditableAddress({
                ...editAddress,
                country: e.target.value
              })
            )
          }}
          value={editAddress?.country as string}
        />{' '}
        <TextInput
          labelTitle="State"
          placeholder="Select your state  "
          name="state"
          onChange={(e) => {
            dispatch(
              updateCustomerEditableAddress({
                ...editAddress,
                state: e.target.value
              })
            )
          }}
          value={editAddress?.state as string}
        />
      </div>
    </div>
  )
}

export default Location
