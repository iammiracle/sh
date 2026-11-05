import { Select } from 'antd'
import React from 'react'

interface VariantAttrValueProps {
  handleSelect: (e: any) => void
  options: { value: string; label: string }[]
  handleDeselect: (e: any) => void
  disabled: boolean
  values: { value: string; label: string }[]
}

const VariantAttrValue = ({
  handleDeselect,
  handleSelect,
  disabled,
  options,
  values
}: VariantAttrValueProps) => {
  return (
    <Select
      onDeselect={(e: any) => {
        handleDeselect(e)
      }}
      onSelect={(e: any) => {
        handleSelect(e)
      }}
      disabled={disabled}
      options={options}
      mode="tags"
      value={values}
      style={{ width: '100%' }}
      placeholder="Select or Enter Values "
      className="variants__options__tags"
    />
  )
}

export default VariantAttrValue
