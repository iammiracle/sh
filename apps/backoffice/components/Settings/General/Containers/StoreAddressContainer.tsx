import { useUpdateStore } from '@/hooks/settings/updateStore'
import { updateBusinessMiniState } from '@/redux/business/business.reducer'

import { IAddress } from '@/redux/constants'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import React, { useState } from 'react'
import StoreAddress from '../Views/StoreAddresses'

const StoreAddressContainer = () => {
  // Read data from redux
  const { address } = useAppSelector((state) => state.business)

  // Update values
  const [{ city, country, edited, street, state, zip }, setAddress] =
    useState<IAddress>({})
  const handleUpdate = (fieldName: string, value: string) => {
    setAddress((prev) => ({ ...prev, edited: true, [fieldName]: value }))
  }

  //   Save values
  const dispatch = useAppDispatch()
  const { updateStoreFunc, loading } = useUpdateStore()
  const handleSave = async () => {
    const success = await updateStoreFunc({
      city,
      country,
      edited,
      street,
      state,
      zip
    })
    if (success) {
      dispatch(
        updateBusinessMiniState({
          ministate: 'address',
          business: {
            address: {
              city: city || address.city || '',
              state: state || address.state || '',
              zip: zip || address.zip || '',
              country: country || address.country || '',
              street: street || address.street || ''
            }
          }
        })
      )
      setAddress({})
    }
  }

  //   Save google address
  /**
   * Set address from google
   *
   *
   */
  const handleSaveGoogleAddress = (address: IAddress) => {
    if (address && Object.keys(address).length > 0) {
      const currentAddress = { street, city, country, zip, state }

      setAddress({
        ...currentAddress,
        ...address
      })
    }
  }

  return (
    <StoreAddress
      street={street ?? (address.street || '')}
      handleSaveGoogleAddress={handleSaveGoogleAddress}
      city={city ?? (address.city || '')}
      state={state ?? (address.state || '')}
      country={country ?? (address.country || '')}
      handleSave={handleSave}
      handleUpdate={handleUpdate}
      loading={loading || !edited}
      postalCode={zip ?? (address.zip || '')}
    />
  )
}

export default StoreAddressContainer
