import { useAppSelector } from '@/redux/hooks/hooks'
import getLanguagesTimezonesCountries from '@/utils/timezonesCountriesLanguages'
import React, { useEffect } from 'react'
import PreferencesForm from '../User/Personal/PreferencesForm'

interface PreferencesContainerProps {
  handleCancel: () => void
  handleUpdate: () => void
  loading: boolean
}

const PreferencesContainer = ({
  handleCancel,
  loading,
  handleUpdate
}: PreferencesContainerProps) => {
  /**
   * Fetch languages, timezones
   */

  const { languages, timezones } = useAppSelector((state) => state.config)

  useEffect(() => {
    if (languages.length === 0) {
      //  Fetch the app config
      getLanguagesTimezonesCountries()
    }
  }, [languages])
  return (
    <PreferencesForm
      dateFormats={[]}
      languages={
        languages
          ? languages.map((lang) => ({
              label: lang?.label!,
              value: lang?.value!
            }))
          : []
      }
      handleCancel={handleCancel}
      handleUpdate={handleUpdate}
      loading={loading}
      timezones={
        timezones
          ? timezones.map((timezone) => ({
              label: timezone?.label!,
              value: timezone?.value!
            }))
          : []
      }
    />
  )
}

export default PreferencesContainer
