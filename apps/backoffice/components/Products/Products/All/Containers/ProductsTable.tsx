import { useFetchAllProducts } from '@/hooks/products/list/allProducts'
import { useDeleteProduct } from '@/hooks/products/list/deleteProducts'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { setProducts } from '@/redux/products/products.reducer'
import { IProducts } from '@/redux/types/product'
import React, { useEffect } from 'react'
import ProductTable from '../Products/ProductsTable/Table'

const ProductsTableContainer = () => {
  // Fetch all products and set them in redux
  const { data, fetch } = useFetchAllProducts()
  const dispatch = useAppDispatch()
  const { products } = useAppSelector((state) => state.products)

  const productCount = Object.keys(products).length

  useEffect(() => {
    if (productCount === 0) {
      fetch()
    }
  }, [productCount, fetch])

  useEffect(() => {
    if (data?.allProducts) {
      const products: IProducts = {}
      data.allProducts.forEach((prod) => {
        products[prod.uuid] = {
          id: prod.id,
          price: Number(prod.price ?? 0),
          sku: prod.sku || 'unknown',
          stock: prod.stock || 0,
          name: prod.name,
          category: prod.category?.name || 'unknown',
          uuid: prod.uuid
        }
      })

      dispatch(
        setProducts({
          products
        })
      )
    }
  }, [data, dispatch])
  // Delete a product
  const { handleDeleteFunc } = useDeleteProduct()
  
  return (
    <ProductTable
      handleDelete={handleDeleteFunc}
      products={Object.values(products)}
    />
  )
}

export default ProductsTableContainer
