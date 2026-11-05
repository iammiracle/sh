import React from 'react'
import Select, { StylesConfig } from 'react-select'

type SelectInputProps = {
  onChange: (event: any) => void
  onBlur?: (event: any) => void
  name: string
  labelTitle: string
  placeholder?: string
  isOptional?: boolean
  style?: StylesConfig<string, false, any> | undefined
  value: string
  options: any[] | undefined
  loading?: boolean
}

const SelectInput = ({
  labelTitle,
  placeholder,
  value,
  options,
  onChange,
  loading,
  style
}: SelectInputProps) => {
  return (
    <div className="common__select__field">
      <label htmlFor="currency">{labelTitle}</label>
      <Select
        options={options}
        value={value}
        classNamePrefix="select__inner"
        placeholder={value || placeholder}
        onChange={onChange}
        isLoading={loading}
        styles={style}
      />
    </div>
  )
}

export default SelectInput
