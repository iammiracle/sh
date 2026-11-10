import { Select } from 'antd'
import React from 'react'

interface VariantAttrValueProps {
  handleSelect: (e: string) => void
  options: { value: string; label: string }[]
  handleDeselect: (e: string) => void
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
      // antd reports the raw option value (a string) to these two, although
      // its types infer the labelled object from `value`
      onDeselect={(e) => {
        handleDeselect(e as unknown as string)
      }}
      onSelect={(e) => {
        handleSelect(e as unknown as string)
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
