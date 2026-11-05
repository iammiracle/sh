import TextInput from '@/components/Common/TextInput'
import { updateCustomerField } from '@/redux/customers/customers.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'

const Overview = () => {
  const { firstName, lastName, email, phoneNumber } = useAppSelector(
    (state) => state.customers.customer
  )
  const dispatch = useAppDispatch()
  return (
    <div className="customer__overview cm-border">
      <h3 className="customer__overview__heading">Customer Overview</h3>
      <div className="customer__overview__body mt-7">
        <div className="grid  grid-cols-1 mid:grid-cols-2 gap-5">
          <TextInput
            labelTitle="First Name"
            name="firstName"
            onChange={(e) => {
              dispatch(
                updateCustomerField({
                  fieldName: 'firstName',
                  value: e.target.value as string
                })
              )
            }}
            value={firstName || ''}
          />
          <TextInput
            labelTitle="Last Name"
            name="lastName"
            onChange={(e) => {
              dispatch(
                updateCustomerField({
                  fieldName: 'lastName',
                  value: e.target.value as string
                })
              )
            }}
            value={lastName || ''}
          />
        </div>
        <div className="grid grid-cols-1 mid:grid-cols-2 gap-5 mt-5">
          <TextInput
            labelTitle="Email Address"
            name="emailAddress"
            onChange={(e) => {
              dispatch(
                updateCustomerField({
                  fieldName: 'email',
                  value: e.target.value as string
                })
              )
            }}
            value={email || ''}
          />
          <TextInput
            labelTitle="Phone Number"
            name="phoneNumber"
            value={phoneNumber || ''}
            onChange={(e) => {
              dispatch(
                updateCustomerField({
                  fieldName: 'phoneNumber',
                  value: e.target.value as string
                })
              )
            }}
          />
        </div>
      </div>
    </div>
  )
}

export default Overview
