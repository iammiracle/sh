import { Select } from 'antd'
import React from 'react'
interface VariantAttrProps {
  handleOptionSelect: (e: string) => void
  options: { label: string; value: string }[]
  loading: boolean
  value:
    | {
        label: string
        value: string
      }
    | undefined
}

const VariantAttr = ({
  handleOptionSelect,
  options,
  value,
  loading
}: VariantAttrProps) => {
  return (
    <div className="w-full    text-primary-blue_dark_1 ">
      <Select
        // antd reports the raw option value (a string) here, although its
        // types infer the labelled object from `value`
        onSelect={(e) => {
          handleOptionSelect(e as unknown as string)
        }}
        value={value ? [value] : []}
        options={options}
        mode="tags"
        classNames={{
          popup: {
            root: `${
              value && value?.label.length > 0 && 'variants__options__hide'
            }`
          }
        }}
        maxTagCount={1}
        disabled={loading}
        maxLength={1}
        style={{ width: '100%' }}
        placeholder="Select or Enter Attribute"
        className="variants__options__tags variants__options__tags__attr "
      />
    </div>
  )
}

export default VariantAttr
