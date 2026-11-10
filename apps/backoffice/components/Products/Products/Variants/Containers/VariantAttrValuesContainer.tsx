import Message from '@/components/Common/Message'
import {
  useCreateattributevalueMutation,
  
} from '@/graphql/generated/schema'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import {
  addProductAttrValue,
  removeProductAttrValue
} from '@/redux/products/products.reducer'
import React, { useEffect, useState } from 'react'
import VariantAttrValue from '../Variants/VariantAttrValue'

interface VariantAttrValuesContainerProps {
  optionId: string
  localOption: boolean
}

const VariantAttrValuesContainer = ({
  optionId,
  localOption
}: VariantAttrValuesContainerProps) => {
  const dispatch = useAppDispatch()

  const [options, setOptions] = useState<{ label: string; value: string }[]>([])
  const { attr, attrValues, } = useAppSelector(
    (state) => state.products.variants
  )

  /**
   * Set options
   */
  useEffect(() => {
    if (attr && typeof attr === 'object') {
      const optionIndex = attr.findIndex((att) => att.id === optionId)
      if (optionIndex !== -1) {
        setOptions(
          attr[optionIndex as number].values.map((val) => ({
            label: val.name,
            value: val.id
          }))
        )
      }
    }
  }, [attr, localOption])

  /**
   * Deal with input change
   */

  /**
   * Create a new attributevalue
   */
  const [createAttributeValue, createAttributeValueStatus] =
    useCreateattributevalueMutation({
      onError: (error) => {
        Message.error(error.message)
      },
      onCompleted: ({ createAttributeValue }) => {
        if (createAttributeValue?.errors) {
          Message.error(createAttributeValue.errors[0]?.messages as string)
        }
        if (createAttributeValue?.ok) {
          dispatch(
            addProductAttrValue({
              attrId: optionId,
              id: createAttributeValue.attributeValue?.id as string,
              name: createAttributeValue.attributeValue?.value as string
            })
          )
        }
      },
      refetchQueries: ['GETALLATTRIBUTES']
    })

  /**
   * Onselect
   */

  const handleSelect = (e: string) => {
    const index = options.findIndex((opt) => opt.value === e)
    if (index === -1) {
      createAttributeValue({
        variables: {
          input: {
            value: e,
            attribute: optionId
          }
        }
      })
      return
    }

    dispatch(
      addProductAttrValue({
        attrId: optionId,
        id: e,
        name: options[index].label
      })
    )
  }

  /**
   * OnDeselect
   */

  const handleDeselect = (e: string) => {
    dispatch(removeProductAttrValue({ attrValId: e }))
  }

  return (
    <VariantAttrValue
      handleDeselect={handleDeselect}
      handleSelect={handleSelect}
      options={options}
      values={
        attrValues
          ?.filter((att) => att.attrId === optionId)
          .map((attrVal) => ({
            label: attrVal.name,
            value: attrVal.id
          })) || []
      }
      disabled={localOption || createAttributeValueStatus.loading}
    />
  )
}

export default VariantAttrValuesContainer
