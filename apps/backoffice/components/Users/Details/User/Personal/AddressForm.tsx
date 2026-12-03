import { useEffect, useState } from 'react'
import TextInput from '@/components/Common/TextInput'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { editUserAddress, updateUserField } from '@/redux/users/users.reducer'
import Address from '@/components/Common/Address/Address'
import { IAddress } from '@/redux/constants'
import type { TabProps } from './types'

export const AddressForm = ({
  handleUpdate,
  handleCancel,
  loading
}: TabProps) => {
  const dispatch = useAppDispatch()
  const { street, city, country, state, zip } = useAppSelector(
    (state) => state.users.user
  )
  // const { countries } = useAppSelector((state) => state.config)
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
  //   if (country && country.length > 0) {
  //     const index = countries.findIndex((value) => value.code === country)
  //     setFormattedCountry(countries[index]?.name || country)
  //   }
  // }, [country])

  // /**
  //  * Set states from the country input
  //  */

  // const [states, setStates] = useState<{ label: string; value: string }[]>([])
  // useEffect(() => {
  //   if (country && country.length > 0) {
  //     const list: string[] = getStates(country.toLowerCase()) || []
  //     list.length > 0 &&
  //       setStates(list.map((state) => ({ label: state, value: state })))
  //   }
  // }, [country])

  /**
   * Set address from google
   */
  const [address, setAddress] = useState<IAddress>({})

  useEffect(() => {
    console.log(address)
    if (address && Object.keys(address).length > 0) {
      const editAddress = { street, city, country, state, zip }
      dispatch(
        editUserAddress({
          ...editAddress,
          ...address
        })
      )
    }
  }, [address])

  return (
    <form className="mt-5 personal__form">
      <div className="mb-7">
        <Address
          streetAddress={true}
          streetValue={street}
          setParentAddress={setAddress}
        />
      </div>
      <div className="grid base:grid-cols-2 gap-5">
        <TextInput
          labelTitle="Postal Code"
          name="postalCode"
          placeholder="Enter your postalCode"
          value={zip}
          onChange={(e) => {
            dispatch(
              updateUserField({
                fieldName: 'zip',
                value: e.target.value as string
              })
            )
          }}
          style={{
            height: '41px'
          }}
        />
        <TextInput
          labelTitle="City"
          name="city"
          placeholder="Enter your city"
          value={city}
          onChange={(e) => {
            dispatch(
              updateUserField({
                fieldName: 'city',
                value: e.target.value as string
              })
            )
          }}
          style={{
            height: '41px'
          }}
        />
      </div>
      <div className="grid base:grid-cols-2 gap-5 mt-7">
        <TextInput
          labelTitle="Country"
          placeholder="Select your country"
          name="country"
          onChange={(e) => {
            dispatch(
              updateUserField({
                fieldName: 'country',
                value: e.target.value as string
              })
            )
          }}
          value={country as string}
        />{' '}
        <TextInput
          labelTitle="State"
          placeholder="Select your state  "
          name="state"
          onChange={(e) => {
            dispatch(
              updateUserField({
                fieldName: 'state',
                value: e.target.value as string
              })
            )
          }}
          value={state as string}
        />
      </div>
      <div className="personal__form__btn mt-7 pb-4">
        <button
          className="personal__form__submit"
          type="button"
          onClick={handleUpdate}
          disabled={loading}
        >
          Update Profile
        </button>
        <button
          className="personal__form__cancel ml-6"
          type="button"
          onClick={handleCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
