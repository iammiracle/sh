import { useUpdateProductHandler } from '@/hooks/products/update'
import { useFetchProductByUUID } from '@/hooks/products/update/fetchProduct'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { clearProductState } from '@/redux/products/products.reducer'
import React, { useEffect } from 'react'

import Product from '../Product'

const UpdateContainer = () => {
  const values = useAppSelector((state) => state.products.editProduct)

  const dispatch = useAppDispatch()

  /**
   * Clear Product states on page load
   */

  useEffect(() => {
    dispatch(clearProductState())
  }, [dispatch])

  // Fetch product
  useFetchProductByUUID()

  const { editAttrVal } = useAppSelector((state) => state.products.variants)

  const { handleUpdateProductFunc, loading } = useUpdateProductHandler()

  const handleUpdate = async () => {
    handleUpdateProductFunc()
  }
  return (
    <Product
      handleSave={handleUpdate}
      buttonName="Update"
      loading={loading || (Object.keys(values).length === 0 && !editAttrVal)}
    />
  )
}

export default UpdateContainer
