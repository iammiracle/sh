import Message from '@/components/Common/Message'
import { useDeleteproductMutation } from '@/graphql/generated/schema'
import { useAppDispatch } from '@/redux/hooks/hooks'
import { deleteProductsProduct } from '@/redux/products/products.reducer'
import { useEffect } from 'react'

export const useDeleteProduct = () => {
  const dispatch = useAppDispatch()
  /**
   * Delete product
   */
  const [deleteProduct, { loading }] = useDeleteproductMutation({
    onError: (error) => {
      Message.error(error.message)
    },
    onCompleted: (data) => {
      if (data.deleteProduct?.errors) {
        Message.error(data.deleteProduct.errors[0]?.messages as string)
      }
      if (data.deleteProduct?.ok) {
        Message.success('Product deleted successfully!')
      }
    }
    // refetchQueries: ['GETALLPRODUCTS']
  })

  //   Loading status
  useEffect(() => {
    if (loading) {
      Message.loading('Deleting product!', 'deleteProductLoader')
    } else {
      Message.destroy('deleteProductLoader')
    }
  }, [loading])

  const handleDeleteFunc = async (uuid: string) => {
    const { data } = await deleteProduct({
      variables: {
        uuid
      }
    })
    if (data?.deleteProduct?.ok) {
      dispatch(deleteProductsProduct({ productUUID: uuid }))
    }
  }

  return { handleDeleteFunc, loading }
}
