import Message from '@/components/Common/Message'
import {
  useCreateproductattributelineMutation,
  useUpdateproductattributelineMutation
} from '@/graphql/generated/schema'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import {
  productVariantsDefaultValues,
  updateProductField
} from '@/redux/products/products.reducer'

export const useUpdateAttrValues = () => {
  const dispatch = useAppDispatch()
  const { attrLineId, attrValues } = useAppSelector(
    (state) => state.products.variants
  )
  const { id } = useAppSelector((state) => state.products.product)
  const [updateProductAttributeLine, { loading }] =
    useUpdateproductattributelineMutation({
      onError: (error) => {
        Message.error(error.message)
      },
      onCompleted: ({ updateProductAttributeLine }) => {
        if (updateProductAttributeLine?.errors) {
          Message.error(
            updateProductAttributeLine.errors[0]?.messages as string
          )
        }
        if (updateProductAttributeLine?.ok) {
          dispatch(productVariantsDefaultValues({ editAttrVal: false }))
        }
      }
    })

  const updateAttrFunc = async (): Promise<boolean> => {
    const { data } = await updateProductAttributeLine({
      variables: {
        uuid: attrLineId as string,
        input: {
          attributeValues: attrValues?.map((attrVal) => attrVal.id),
          product: id
        }
      }
    })

    if (data?.updateProductAttributeLine?.ok) {
      return true
    }

    return false
  }
  return { loading, updateAttrFunc }
}

export const useCreateAttrValues = () => {
  const dispatch = useAppDispatch()
  const { attrValues } = useAppSelector((state) => state.products.variants)
  const id = useAppSelector((state) => state.products.product.id)
  const [createProductAttributeLine, { loading }] =
    useCreateproductattributelineMutation({
      onError: (error) => {
        Message.error(error.message)
      },
      onCompleted: ({ createProductAttributeLine }) => {
        if (createProductAttributeLine?.errors) {
          Message.error(
            createProductAttributeLine.errors[0]?.messages as string
          )
        }
        if (createProductAttributeLine?.ok) {
          Message.success('Product updated successfully!')
          dispatch(productVariantsDefaultValues({ editAttrVal: false }))
          dispatch(
            updateProductField({
              fieldName: 'attrLineId',
              value: createProductAttributeLine?.productAttributeLine
                ?.id as string
            })
          )
        }
      }
    })

  const createAttrValues = async (): Promise<boolean> => {
    const { data } = await createProductAttributeLine({
      variables: {
        input: {
          attributeValues: attrValues?.map((attrVal) => attrVal.id),
          product: id as string
        }
      }
    })

    if (data?.createProductAttributeLine?.ok) {
      return true
    }
    return false
  }
  return { loading, createAttrValues }
}

export const useHandleAttrValues = () => {
  const { updateAttrFunc } = useUpdateAttrValues()
  const { createAttrValues } = useCreateAttrValues()
  const { attrLineId } = useAppSelector((state) => state.products.variants)
  const attrValuesHandlerFunc = (): Promise<boolean> => {
    /**
     * Create an attributeLine
     */
    if (!attrLineId || attrLineId.length === 0) {
      return createAttrValues()
    }
    /**
     * Update attributeLine
     */
    return updateAttrFunc()
  }

  return { attrValuesHandlerFunc }
}
