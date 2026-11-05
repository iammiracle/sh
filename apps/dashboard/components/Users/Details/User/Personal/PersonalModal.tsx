import { FC, useEffect, useState } from 'react'
import { Modal, Tabs } from 'antd'
import Image from 'next/image'
import TextInput from '@/components/Common/TextInput'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { editUserAddress, updateUserField } from '@/redux/users/users.reducer'
import PreferencesContainer from '../../Containers/PreferencesContainer'
import Address from '@/components/Common/Address/Address'
import { IAddress } from '@/redux/constants'

interface TabProps {
  handleUpdate: () => void
  handleCancel: () => void
  loading: boolean
}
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
          onChange={(e: any) => {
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
          onChange={(e: any) => {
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

const PersonalForm = ({ handleUpdate, handleCancel, loading }: TabProps) => {
  const dispatch = useAppDispatch()
  const { lastName, firstName, phoneNumber } = useAppSelector(
    (state) => state.users.user
  )

  return (
    <form className="mt-5 personal__form">
      <div className="grid base:grid-cols-2 gap-5">
        <TextInput
          labelTitle="First Name"
          name="firstName"
          placeholder="Enter your name"
          value={firstName}
          onChange={(e) => {
            dispatch(
              updateUserField({
                fieldName: 'firstName',
                value: e.target.value as string
              })
            )
          }}
          style={{
            height: '41px'
          }}
        />
        <TextInput
          labelTitle="Last Name"
          name="lastName"
          placeholder="Enter your display name"
          value={lastName}
          onChange={(e) => {
            dispatch(
              updateUserField({
                fieldName: 'lastName',
                value: e.target.value as string
              })
            )
          }}
          style={{
            height: '41px'
          }}
        />
      </div>
      <div className="grid base:grid-cols-2 gap-5 mt-5 base:mt-8">
        <TextInput
          labelTitle="Phone Number"
          name="phoneNumber"
          placeholder="Enter your phone Number"
          value={phoneNumber}
          onChange={(e) => {
            dispatch(
              updateUserField({
                fieldName: 'phoneNumber',
                value: e.target.value as string
              })
            )
          }}
          style={{
            height: '41px'
          }}
        />
        {/* 
        Temporarily disable dob */}
        {/* <div className="personal__form__dob">
          <label htmlFor="dob" className="">
            Date of Birth
          </label>
          <DatePicker
            onChange={(e: moment.Moment | null) => {
              dispatch(
                updateUserField({ fieldName: 'dob', value: e?.calendar()! })
              )
            }}
            className="personal__form__dob__input"
          />
        </div> */}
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

const PersonalModal: FC<{
  visible: boolean
  handleUpdate: () => void
  handleCancel: () => void
  handleClose: () => void
  loading: boolean
}> = ({ visible, handleCancel, loading, handleUpdate, handleClose }) => {
  return (
    <div className="personal__modal__container">
      <Modal
        title={<h3 className="text-md font-bold pt-4">Update Profile</h3>}
        open={visible}
        centered={true}
        onCancel={handleClose}
        closeIcon={
          <button className="relative top-4 right-1">
            <Image
              src="/store/static-assets/icons/close.png"
              alt="Close"
              height={14}
              width={14}
            />
          </button>
        }
        className="personal__modal"
        width={600}
        styles={{ body: { minHeight: '300px' } }}
        footer={null}
      >
        <Tabs
          defaultActiveKey="1"
          items={[
            {
              key: '1',
              label: <h6 className="font-base">Personal</h6>,
              children: (
                <PersonalForm
                  loading={loading}
                  handleUpdate={handleUpdate}
                  handleCancel={handleCancel}
                />
              )
            },
            // {
            //   key: '2',
            //   label: <h6 className="font-base">Address</h6>,
            //   children: (
            //     <AddressForm
            //       loading={loading}
            //       handleUpdate={handleUpdate}
            //       handleCancel={handleCancel}
            //     />
            //   )
            // },
            {
              key: '3',
              label: <h6 className="font-base">Preferences</h6>,
              children: (
                <PreferencesContainer
                  loading={loading}
                  handleUpdate={handleUpdate}
                  handleCancel={handleCancel}
                />
              )
            }
          ]}
        />
      </Modal>
    </div>
  )
}

export default PersonalModal
