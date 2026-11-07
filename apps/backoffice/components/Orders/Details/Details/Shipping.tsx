import React from 'react'

interface ShippingProps {
  firstName: string
  lastName: string
  country: string
  email: string
  phoneNumber: string
  state: string
  postalCode: string
  streetAddress: string
  city: string
}

const Shipping = ({
  country,
  email,
  firstName,
  lastName,
  phoneNumber,
  city,
  postalCode,
  state,
  streetAddress
}: ShippingProps) => {
  console.log(email)
  return (
    <div className="details__shipping cm-border rounded-md">
      <h4 className="details__shipping__title mb-8">Shipping Details</h4>
      <div className="details__shipping__body">
        <p className="font-xs">{firstName + ' ' + lastName}</p>
        <p className="font-xs">{country}</p>
        <p className="font-xs">
          <span
            className="text-primary-blue_dark_2"
            style={{
              fontWeight: 600
            }}
          >
            {email}
          </span>
        </p>
        <p className="font-xs">{state}</p>
        <p className="font-xs">{phoneNumber}</p>
        <p className="font-xs">
          {streetAddress + ' ' + postalCode + ', ' + city}
        </p>
      </div>
    </div>
  )
}

export default Shipping
