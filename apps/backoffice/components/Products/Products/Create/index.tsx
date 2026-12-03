import { useCreateProduct } from '@/hooks/products/create'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { clearProductState } from '@/redux/products/products.reducer'
import React, { useEffect } from 'react'
import Product from '../Product'

const CreateContainer = () => {
  const values = useAppSelector((state) => state.products.editProduct)

  const dispatch = useAppDispatch()

  /**
   * Clear Product states on page load
   */
  useEffect(() => {
    dispatch(clearProductState())
  }, [dispatch])

  // Create  product
  const { createProductFunc, loading } = useCreateProduct()

  return (
    <Product
      handleSave={createProductFunc}
      loading={loading || Object.keys(values).length === 0}
    />
  )
}

export default CreateContainer
