import React, { FocusEventHandler } from 'react'
import Select, { StylesConfig } from 'react-select'

interface SelectOption {
  label: string
  value: string
}

type SelectInputProps = {
  onChange: (option: SelectOption) => void
  onBlur?: FocusEventHandler<HTMLInputElement>
  name: string
  labelTitle: string
  placeholder?: string
  isOptional?: boolean
  style?: StylesConfig<SelectOption, false> | undefined
  value: string
  options: SelectOption[] | undefined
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
      <Select<SelectOption, false>
        options={options}
        // The current value arrives as its display string, not as an option
        value={value as unknown as SelectOption}
        classNamePrefix="select__inner"
        placeholder={value || placeholder}
        onChange={(option) => {
          // Single, non-clearable select: only a chosen option is reported
          if (option) onChange(option)
        }}
        isLoading={loading}
        styles={style}
      />
    </div>
  )
}

export default SelectInput
