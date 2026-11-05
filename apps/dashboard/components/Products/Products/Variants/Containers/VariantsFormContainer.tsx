import Message from '@/components/Common/Message'
import {
  useGetproductvariantsLazyQuery,
  useUpdateproductvariantMutation
} from '@/graphql/generated/schema'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { removeProductEditVariant } from '@/redux/products/products.reducer'
import React, { useEffect, useState } from 'react'
import VariantsForm from '../Variants/VariantsForm'

const VariantsFormContainer = () => {
  const dispatch = useAppDispatch()
  /**
   * Set variants
   */
  const { open } = useAppSelector((state) => state.products.productVariantModal)
  const [variants, setVariants] = useState<
    {
      id: string
      image: string
      extraPrice: number
      name: string
    }[]
  >([])

  /**
   * Fetch variants
   */

  const { id } = useAppSelector((state) => state.products.product)
  const [getProductVariants, { loading }] = useGetproductvariantsLazyQuery({
    onCompleted: ({ getProduct }) => {
      if (getProduct?.variants) {
        setVariants(
          getProduct.variants.map((varr) => ({
            extraPrice: varr.extraPrice,
            id: varr.id,
            image: '',
            name:
              varr.attributeValues.reduce(
                (prev, current) =>
                  prev.length > 0 ? prev + '/' + current.value : current.value,
                ''
              ) || ''
          }))
        )
      }
    },
    fetchPolicy: 'cache-and-network',
    variables: {
      id: id as string
    }
  })

  /**
   * Fetch variants
   */
  useEffect(() => {
    setVariants([])
    getProductVariants()
  }, [open])

  /**
   * Save changes
   */
  const { editVariants } = useAppSelector((state) => state.products.variants)
  const [, updateProductVariantStatus] = useUpdateproductvariantMutation({
    onError: (error) => {
      Message.error(error.message)
    },
    onCompleted: ({ updateProductVariant }) => {
      if (updateProductVariant?.errors) {
        Message.error(updateProductVariant.errors[0]?.messages as string)
      }
      if (updateProductVariant?.ok) {
        dispatch(
          removeProductEditVariant({
            variantId: updateProductVariant.productVariant?.id as string
          })
        )
        if (editVariants.length > 0) {
          handleSave()
        }
        if (editVariants.length === 0) {
          Message.success('Variants saved successfully!')
        }
      }
    }
  })
  const handleSave = () => {
    // TODO: TO BE UPDATED TO HAVE RIGHT VARIABLES

    return Message.warn('Operation temporarily disabled.')
    // updateProductVariant({
    //   variables: {
    //     uuid: editVariants[0].id,
    //     input: {
    //       extraPrice: editVariants[0].extraPrice
    //     }
    //   }
    // })
  }

  return (
    <VariantsForm
      saveLoading={updateProductVariantStatus.loading}
      loading={loading}
      variants={variants}
      handleSave={handleSave}
    />
  )
}

export default VariantsFormContainer
