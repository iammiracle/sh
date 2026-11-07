import { useUpdateStore } from '@/hooks/settings/updateStore'
import { updateBusinessMiniState } from '@/redux/business/business.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { ITimezone } from '@/redux/types/business'
import getLanguagesTimezonesCountries from '@/utils/timezonesCountriesLanguages'
import React, { useEffect, useState } from 'react'
import Standards from '../Views/Standards'

const StandardsContainer = () => {
  // Fetch timezones
  const { timezones } = useAppSelector((state) => state.config)
  useEffect(() => {
    if (timezones.length === 0) {
      getLanguagesTimezonesCountries()
    }
  }, [timezones])

  //   Read data from redux
  const { timezone } = useAppSelector((state) => state.business)

  // Update values
  const [currentTimezone, setTimezone] = useState<ITimezone>({
    timezone: '',
    edited: false
  })
  const handleUpdate = (value: string) => {
    setTimezone({ timezone: value, edited: true })
  }

  //   Save values
  const dispatch = useAppDispatch()
  const { updateStoreFunc, loading } = useUpdateStore()
  const handleSave = async () => {
    const success = await updateStoreFunc({
      timezone: currentTimezone.timezone
    })
    if (success) {
      dispatch(
        updateBusinessMiniState({
          ministate: 'timezones',
          business: {
            timezone: {
              timezone: currentTimezone.timezone
            }
          }
        })
      )
      setTimezone({ timezone: currentTimezone.timezone, edited: false })
    }
  }

  return (
    <Standards
      handleSave={handleSave}
      handleUpdate={handleUpdate}
      loading={loading || !currentTimezone.edited}
      timezones={timezones}
      timezone={currentTimezone.timezone || timezone.timezone || ''}
    />
  )
}

export default StandardsContainer
