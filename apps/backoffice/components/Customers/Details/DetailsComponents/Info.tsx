import { useAppSelector } from '@/redux/hooks/hooks'
import { useEffect, useState } from 'react'

import ContactInfo from './ContactInfo'
import ShippingAddresses from './ShippingAddresses'
import { IAddress } from '@/redux/constants'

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

  /**
   * Filter primary address
   */

  const [address, setAddress] = useState<{
    addresses: IAddress[]
    primaryAddress: IAddress
  }>({
    addresses: [],
    primaryAddress: {
      city: '',
      zip: '',
      country: '',
      state: '',
      addressUUID: '',
      type: '',
      street: ''
    }
  })
  useEffect(() => {
    if (addresses) {
      const otherAddress = addresses.filter(
        (address) => address.type?.toLowerCase() !== 'billing'
      )
      const primary = addresses.filter(
        (address) => address.type?.toLowerCase() === 'billing'
      )

      setAddress({
        addresses: otherAddress,
        primaryAddress: primary[0]?.addressUUID
          ? primary[0]
          : {
              city: '',
              zip: '',
              country: '',
              state: '',
              addressUUID: '',
              type: '',
              street: ''
            }
      })
    }
  }, [addresses])

  return (
    <div className="customers__details__info w-full ">
      <ContactInfo
        firstName={firstName}
        lastName={lastName}
        email={email}
        dateJoined={dateJoined}
        phoneNumber={phoneNumber}
        notes={notes}
        primaryAddress={address.primaryAddress}
      />
      <ShippingAddresses
        addresses={address.addresses}
        handleDelete={handleDelete}
      />
    </div>
  )
}

export default Info
