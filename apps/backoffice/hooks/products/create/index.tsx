import Message from '@/components/Common/Message'
import { useCreateproductMutation } from '@/graphql/generated/schema'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import {
  clearProductState,
  updateProductsProduct
} from '@/redux/products/products.reducer'
import store from '@/redux/store'
import { useRouter } from 'next/router'
import { useEffect } from 'react'
import { clearWindowUrls } from '../common/clearWindowUrls'
import { getImages } from '../common/getImages'

const images = () => {
  return store.getState().products.editProduct.images
}

export const useCreateProduct = () => {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const { products, product } = useAppSelector((state) => state.products)

  const values = useAppSelector((state) => state.products.editProduct)
  const { currency } = useAppSelector((state) => state.business.business)
  /**
   * Create product
   */
  const [createProduct, { loading }] = useCreateproductMutation({
    onError: (error) => {
      Message.error(error.message)
    },
    onCompleted: (data) => {
      if (data.createProduct?.errors) {
        Message.error(data.createProduct.errors[0]?.messages as string)

        return
      }
      if (data.createProduct?.ok) {
        Message.success('Product created successfully!')

        dispatch(clearProductState())
        clearWindowUrls(values?.images?.map((image) => image.url) || [])

        router.push('/product/edit?uuid=' + data.createProduct.product?.uuid)
      }
    }
    // refetchQueries: ['GETALLPRODUCTS']
  })
  // Loading status
  useEffect(() => {
    if (loading) {
      Message.loading('creating product, just a sec!', 'createProductLoader')
    } else {
      Message.destroy('createProductLoader')
    }
  }, [loading])

  const createProductFunc = async () => {
    //   Check if required fields are present
    const { description, price, name } = values

    if (!name) {
      Message.error('Name is required!')
      return
    }
    if (!description) {
      Message.error('Description is required!')
      return
    }
    if (!price) {
      Message.error('Price is required!')
      return
    }

    if (!currency) {
      Message.error(
        'Currency Code required. Go to settings/General settings page to update!',
        { duration: 10 }
      )
      return
    }

    if (!images() || images()?.length === 0) {
      Message.error('Atleast one image is required!')
      return
    }

    const { data } = await createProduct({
      variables: {
        input: {
          seoDescription: values.metaDescription,
          seoTitle: values.pageTitle,
          description: values.description,
          name: values.name,
          category: values.category?.id,
          price: values.price,
          type: 'storable',
          tags: values?.tags?.map((tag) => tag.tag),
          currencyCode: currency,
          sku: values.sku,
          stock: values.stockQuantity || 1,
          productMedia: await getImages(images()),
          imageAlt: values.name
        }
      }
    })
    if (data?.createProduct?.ok) {
      if (Object.keys(products).length === 0) return true

      dispatch(
        updateProductsProduct({
          product: {
            category: product.category?.name || 'Unknown',
            id: data.createProduct.product?.id as string,
            uuid: data.createProduct.product?.uuid as string,
            name: name as string,
            price: price || 0,
            sku: product.sku || 'Unknown',
            stock: values.stockQuantity || product.stockQuantity || 1
          }
        })
      )
    }
  }

  return { loading, createProductFunc }
}
