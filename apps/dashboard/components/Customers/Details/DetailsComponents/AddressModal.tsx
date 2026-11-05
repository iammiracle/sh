import { useEffect, useState } from 'react'
import { Modal } from 'antd'
import Image from 'next/image'

import TextInput from '@/components/Common/TextInput'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'

import {
  closeCustomerDetailsAddressModal,
  updateCustomerEditableAddress
} from '@/redux/customers/customers.reducer'

import AddressModalContainer from '../Containers/AddressModalContainer'
import Address from '@/components/Common/Address/Address'
import { IAddress } from '@/redux/constants'

interface AddressFormProps {
  handleSave: () => void
  loading: boolean
}

export const AddressForm = ({ handleSave, loading }: AddressFormProps) => {
  const dispatch = useAppDispatch()
  const { editAddress } = useAppSelector((state) => state.customers.customer)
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
  //   if (editAddress?.country && editAddress?.country.length > 0) {
  //     const index = countries.findIndex(
  //       (value) => value.code === editAddress?.country
  //     )
  //     setFormattedCountry(countries[index]?.name || editAddress?.country)
  //   }
  // }, [editAddress?.country])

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
    <form className="mt-5 personal__form">
      <div className="mb-7">
        <Address
          streetValue={editAddress?.street}
          streetAddress={true}
          setParentAddress={setAddress}
          type="shipping"
          heightInPixels="41px"
        />
      </div>

      <div className="grid base:grid-cols-2 gap-5 mt-7">
        <TextInput
          type={'text'}
          labelTitle="Postal Code"
          name="postalCode"
          placeholder="Enter your postCode"
          value={editAddress?.zip}
          onChange={(e) => {
            dispatch(
              updateCustomerEditableAddress({
                ...editAddress,
                zip: e.target.value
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
          value={editAddress?.city}
          onChange={(e) => {
            dispatch(
              updateCustomerEditableAddress({
                ...editAddress,
                city: e.target.value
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
      <div className="personal__form__btn mt-7 pb-4">
        <button
          className="personal__form__submit"
          type="button"
          onClick={handleSave}
          disabled={loading}
        >
          {editAddress?.addressUUID ? 'Update' : 'Create'}
        </button>
        <button
          className="personal__form__cancel ml-6"
          type="button"
          onClick={() => {
            dispatch(closeCustomerDetailsAddressModal())
          }}
        >
          Cancel
        </button>
      </div>
    </form>
  )
}

const PersonalModal = () => {
  const { open, defaultAddress } = useAppSelector(
    (state) => state.customers.customerDetailsAddressModal
  )
  const dispatch = useAppDispatch()

  const handleClose = () => {
    dispatch(closeCustomerDetailsAddressModal())
  }

  return (
    <div className="personal__modal__container">
      <Modal
        title={
          <h3 className="text-md font-bold pt-4">
            {' '}
            {defaultAddress ? 'Update' : 'Create'} address
          </h3>
        }
        visible={open}
        centered={true}
        onCancel={handleClose}
        closeIcon={
          <button className="relative top-4 right-1">
            <Image
              src="/store/static-assets/icons/close.png"
              alt="Close"
              height="14px"
              width="14px"
            />
          </button>
        }
        className="personal__modal"
        width={600}
        bodyStyle={{
          minHeight: '300px'
        }}
        footer={null}
      >
        <AddressModalContainer defaultAddress={defaultAddress} />
      </Modal>
    </div>
  )
}

export default PersonalModal
