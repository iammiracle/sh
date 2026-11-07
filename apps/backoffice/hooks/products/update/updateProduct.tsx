import Message from '@/components/Common/Message'
import { useUpdateproductMutation } from '@/graphql/generated/schema'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { updateProductsProduct } from '@/redux/products/products.reducer'
import store from '@/redux/store'
import { useRouter } from 'next/router'
import { clearWindowUrls } from '../common/clearWindowUrls'
import { getImages } from '../common/getImages'

const images = () => {
  return store.getState().products.editProduct.images
}
export const useUpdateProduct = () => {
  const dispatch = useAppDispatch()
  const values = useAppSelector((state) => state.products.editProduct)
  const products = useAppSelector((state) => state.products.products)

  const { name, category, uuid, id, price, sku, stockQuantity } =
    useAppSelector((state) => state.products.product)
  const router = useRouter()
  /**
   * Update Product
   */
  const [updateProduct, { loading }] = useUpdateproductMutation({
    onError: (error) => {
      Message.error(error.message)
    },
    onCompleted: (data) => {
      if (data.updateProduct?.errors) {
        Message.error(data.updateProduct.errors[0]?.messages as string)
      }
      if (data.updateProduct?.ok) {
        Message.success('Product updated successfully!')
        clearWindowUrls(values?.images?.map((image) => image.url) || [])

        router.replace('/products')
      }
    }
    // refetchQueries: ['GETALLPRODUCTS']
  })
  const updateProductFunc = async (): Promise<boolean> => {
    const { data } = await updateProduct({
      variables: {
        uuid: values.uuid,
        input: {
          seoDescription: values.metaDescription,
          seoTitle: values.pageTitle,
          description: values.description,
          name: values.name,
          category: values.category?.id,
          price: values.price,
          type: 'storable',
          tags: values.tags?.map((tag) => tag.tag) || undefined,
          sku: values.sku,
          stock: values.stockQuantity,
          currencyCode: values.currencyCode,
          productMedia: await getImages(images()),
          imageAlt: name
        }
      }
    })
    if (data?.updateProduct?.ok) {
      if (Object.keys(products).length === 0) return true

      dispatch(
        updateProductsProduct({
          product: {
            category: category?.name || 'Unknown',
            id: id!,
            uuid: uuid as string,
            name: name as string,
            price: price || 0,
            sku: sku || 'Unknown',
            stock: values.stockQuantity || stockQuantity || 1
          }
        })
      )
      return true
    }
    return false
  }
  return { loading, updateProductFunc }
}
