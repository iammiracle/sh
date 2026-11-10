import Message from '@/components/Common/Message'
import {
  useCreateattributeMutation,
  
} from '@/graphql/generated/schema'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import {
 
  updateProductOption,

} from '@/redux/products/products.reducer'
import React, { useEffect, useState } from 'react'
import VariantAttr from '../Variants/VariantAttr'

interface VariantAttrContainerProps {
  optionId: string
  name: string
}

const VariantAttrContainer = ({
  optionId,
  name
}: VariantAttrContainerProps) => {
  const dispatch = useAppDispatch()
  const { attr } = useAppSelector((state) => state.products.variants)
  /**
   * Set options
   */
  const [options, setOptions] = useState<{ label: string; value: string }[]>([])

  useEffect(() => {
    if (attr && typeof attr === 'object') {
      setOptions(attr.map((attr) => ({ label: attr.name, value: attr.id })))
    }
  }, [attr, optionId])
  /**
   * Handle options
   */

  const [createAttribute, createAttributeStatus] = useCreateattributeMutation({
    onError: (error) => {
      Message.error(error.message)
    },
    onCompleted: ({ createAttribute }) => {
      if (createAttribute?.errors) {
        Message.error(createAttribute.errors[0]?.messages as string)
      }
      if (createAttribute?.ok) {
        dispatch(
          updateProductOption({
            id: createAttribute.attribute?.id as string,
            name: createAttribute.attribute?.name as string,
            localOption: false
          })
        )
      }
    },
    refetchQueries: ['GETALLATTRIBUTES']
  })

  const handleOptionSelect = (e: string) => {
    /**
     * Check if the option exists
     */
    const index = options?.findIndex((opt) => opt.value === e)
    //  Create a new option
    if (index === -1) {
      createAttribute({
        variables: {
          input: {
            name: e
          }
        }
      })
      return
    }

    dispatch(
      updateProductOption({
        localOption: false,
        name: options[index].label,
        id: e
      })
    )
  }

  return (
    <VariantAttr
      loading={createAttributeStatus.loading}
      value={name.length > 0 ? { label: name, value: optionId } : undefined}
      options={options}
      handleOptionSelect={handleOptionSelect}
    />
  )
}

export default VariantAttrContainer
