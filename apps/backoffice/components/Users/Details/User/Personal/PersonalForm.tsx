import TextInput from '@/components/Common/TextInput'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { updateUserField } from '@/redux/users/users.reducer'
import type { TabProps } from './types'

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

export default PersonalForm
