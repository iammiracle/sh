import { useUpdateStore } from '@/hooks/settings/updateStore'
import { updateBusinessMiniState } from '@/redux/business/business.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { IBusiness } from '@/redux/types/business'
import React, { useEffect, useState } from 'react'
import BusinessSettings from '../Views/BusinessSettings'

const BusinessSettingsContainer = () => {
  // Read data from redux
  const { business } = useAppSelector((state) => state.business)

  // Update values
  const [
    {
      businessEmail,
      businessName,
      closingHours,
      openingHours,
      phoneNumber,
      edited
    },
    setBusiness
  ] = useState<Partial<IBusiness>>({})
  useEffect(() => {}, [business])
  const handleUpdate = (fieldName: string, value: string) => {
    setBusiness((prev) => ({ ...prev, edited: true, [fieldName]: value }))
  }

  //   Save values
  const dispatch = useAppDispatch()
  const { updateStoreFunc, loading } = useUpdateStore()
  const handleSave = async () => {
    const success = await updateStoreFunc({
      businessEmail,
      businessName,
      closingHours,
      openingHours,
      phoneNumber
    })

    if (success) {
      dispatch(
        updateBusinessMiniState({
          ministate: 'businessSettings',
          business: {
            business: {
              businessEmail: businessEmail || business.businessEmail,
              businessName: businessName || business.businessName,
              closingHours: closingHours || business.closingHours,
              openingHours: openingHours || business.openingHours,
              phoneNumber: phoneNumber || business.phoneNumber,
              id: business.id,
              uuid: business.uuid,
              currency: business.uuid
            }
          }
        })
      )
      setBusiness({})
    }
  }
  return (
    <BusinessSettings
      openingHours={openingHours ?? business.openingHours}
      closingHours={closingHours ?? business.closingHours}
      loading={loading || !edited}
      handleSave={handleSave}
      handleUpdate={handleUpdate}
      name={businessName ?? business.businessName}
      email={businessEmail ?? business.businessEmail}
      phoneNumber={phoneNumber ?? business.phoneNumber}
      currency={business.currency}
    />
  )
}

export default BusinessSettingsContainer
