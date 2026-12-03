import { useAppSelector } from '@/redux/hooks/hooks'

import ContactInfo from './ContactInfo'
import ShippingAddresses from './ShippingAddresses'
import { IAddress } from '@/redux/constants'

const EMPTY_ADDRESS: IAddress = {
  city: '',
  zip: '',
  country: '',
  state: '',
  addressUUID: '',
  type: '',
  street: ''
}

interface InfoProps {
  handleDelete: (uuid: string) => void
}

const Info = ({ handleDelete }: InfoProps) => {
  const {
    firstName = '',
    lastName = '',
    email,
    dateJoined,
    phoneNumber,
    notes,
    addresses
  } = useAppSelector((state) => state.customers.customer)

  // Derived during render: no state copy and no sync effect needed.
  const list = addresses || []
  const shippingAddresses = list.filter(
    (address) => address.type?.toLowerCase() !== 'billing'
  )
  const billing = list.find(
    (address) => address.type?.toLowerCase() === 'billing'
  )
  const primaryAddress = billing?.addressUUID ? billing : EMPTY_ADDRESS

  return (
    <div className="customers__details__info w-full ">
      <ContactInfo
        firstName={firstName}
        lastName={lastName}
        email={email}
        dateJoined={dateJoined}
        phoneNumber={phoneNumber}
        notes={notes}
        primaryAddress={primaryAddress}
      />
      <ShippingAddresses
        addresses={shippingAddresses}
        handleDelete={handleDelete}
      />
    </div>
  )
}

export default Info
