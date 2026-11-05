import { useAppSelector } from '@/redux/hooks/hooks'
import getLanguagesTimezonesCountries from '@/utils/timezonesCountriesLanguages'
import React, { useEffect, useState } from 'react'
import SelectInput from './SelectInput'

interface Props {
  label?: string
  valueAsCode?: string
  valueAsCountryName?: string
  onChange: (code: string) => void
  placeholder?: string
  name?: string
}

const CountryInput = ({
  onChange,
  label,
  valueAsCode,
  name,
  placeholder,
  valueAsCountryName
}: Props) => {
  const { countries } = useAppSelector((state) => state.config)
  useEffect(() => {
    if (countries.length === 0) {
      getLanguagesTimezonesCountries()
    }
  }, [countries])

  /**
   * Format country
   */
  const [formattedCountry, setFormattedCountry] = useState<string>('')
  useEffect(() => {
    if (countries.length !== 0 && valueAsCode && valueAsCode.length > 0) {
      const index = countries.findIndex((value) => value.code === valueAsCode)
      if (index === -1) {
        setFormattedCountry('')
        return
      }

      setFormattedCountry(countries[index].name)
    }
  }, [valueAsCode, countries])

  return (
    <SelectInput
      labelTitle={label || 'CountryName'}
      value={valueAsCountryName || formattedCountry}
      name={name || 'Country'}
      onChange={(e) => {
        onChange(e.value)
      }}
      loading={countries.length === 0}
      options={countries.map((country) => ({
        label: country.name,
        value: country.code
      }))}
      placeholder={placeholder || 'Select your country'}
    />
  )
}

export default CountryInput
