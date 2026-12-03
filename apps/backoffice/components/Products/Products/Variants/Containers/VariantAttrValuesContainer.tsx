import Message from '@/components/Common/Message'
import {
  useCreateattributevalueMutation,
  
} from '@/graphql/generated/schema'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import {
  addProductAttrValue,
  removeProductAttrValue
} from '@/redux/products/products.reducer'
import React from 'react'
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

  const { attr, attrValues } = useAppSelector(
    (state) => state.products.variants
  )

  /**
   * Set options
   */
  const selectedAttribute =
    attr && typeof attr === 'object'
      ? attr.find((attribute) => attribute.id === optionId)
      : undefined
  const options =
    selectedAttribute?.values.map((val) => ({
      label: val.name,
      value: val.id
    })) || []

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
