/**
 * This hook updates the product one step at a time\
 *
 * Steps
 * Check attribute values
 * update attr
 * update product
 */

import Message from '@/components/Common/Message'
import { useAppSelector } from '@/redux/hooks/hooks'
import { useEffect, useState } from 'react'
import { useHandleAttrValues } from './attr'
import { useUpdateProduct } from './updateProduct'


export const useUpdateProductHandler = () => {
  const { editAttrVal } = useAppSelector((state) => state.products.variants)
  const values = useAppSelector((state) => state.products.editProduct)
  const { attrValuesHandlerFunc } = useHandleAttrValues()
  const { updateProductFunc } = useUpdateProduct()

  const [loading, setLoading] = useState<boolean>(false)

  // LOADING STATUS
  useEffect(() => {
    if (loading) {
      Message.loading('updating the product', 'updateProductLoader')
    } else {
      Message.destroy('updateProductLoader')
    }
  }, [loading])

  const handleUpdateProductFunc = async () => {
    /**
     * Check if attributeValues have changes
     */
    setLoading(true)

    if (editAttrVal) {
      const result = await attrValuesHandlerFunc()
      if (!result) return setLoading(false)
    }

    // Check if we should update product

    if (!values || Object.keys(values).length === 0) {
      return setLoading(false)
    }

    //   Update product
    const result = await updateProductFunc()
    if (!result) return setLoading(false)
    setLoading(false)
  }
  return { loading, handleUpdateProductFunc }
}
