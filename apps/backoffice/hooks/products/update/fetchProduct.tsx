import Message from '@/components/Common/Message'
import { useGetproductbyuuidLazyQuery } from '@/graphql/generated/schema'
import { useAppDispatch } from '@/redux/hooks/hooks'
import {
  productDefaultValues,
  productVariantsDefaultValues
} from '@/redux/products/products.reducer'
import { useRouter } from 'next/router'
import { useEffect } from 'react'

export const useFetchProductByUUID = () => {
  const dispatch = useAppDispatch()
  const router = useRouter()
  /**
   * Fetching Product data.
   */
  const [getProductByUUID, getProductStatus] = useGetproductbyuuidLazyQuery({
    onCompleted: ({ getProduct, allAttributes }) => {
      if (getProduct) {
        dispatch(
          productVariantsDefaultValues({
            attrValues:
              getProduct.productattributeline?.attributeValues.map(
                (attrVal) => ({
                  id: attrVal.id,
                  name: attrVal.value,
                  attrId: attrVal.attribute.id,
                  value: attrVal.value
                })
              ) || [],

            attrLineId: getProduct.productattributeline?.id,
            attr:
              allAttributes?.map((attr) => ({
                id: attr.id,
                name: attr.name,
                values: attr.values.map((attrVal) => ({
                  id: attrVal.id,
                  name: attrVal.value
                }))
              })) || '',
            options: Array.from(
              new Set(
                getProduct.productattributeline?.attributeValues.map(
                  (attrVal) =>
                    JSON.stringify({
                      id: attrVal.attribute.id,
                      localOption: false,
                      name: attrVal.attribute.name
                    })
                ) || []
              )
            ).map((item) => JSON.parse(item))
          })
        )

        dispatch(
          productDefaultValues({
            images:
              getProduct.media.map((media) => ({
                uuid: media.uuid as string,
                name: '',
                url: media.imagekitUrl as string
              })) || [],
            name: getProduct?.name,
            id: getProduct?.id,
            uuid: getProduct.uuid,
            description: getProduct?.description || '',
            metaDescription: getProduct?.seoDescription || '',
            pageTitle: getProduct?.seoTitle || '',
            category: getProduct.category || { id: '', name: '' },
            productType: getProduct.type,
            price: Number(getProduct.price ?? 0),
            tags: getProduct.tags,
            collections:
              getProduct.collectionproduct.map((cProd) => ({
                id: cProd.id,
                uuid: cProd.uuid,
                collection: {
                  id: cProd.collection.id,
                  name: cProd.collection.name
                }
              })) || [],
            sku: getProduct.sku || '',
            stockQuantity: getProduct.stock || 0
          })
        )
      }
    },
    onError: (error) => {
      Message.error(error.message)
    },
    fetchPolicy: 'cache-and-network'
  })

  useEffect(() => {
    if (typeof router.query.uuid === 'string') {
      getProductByUUID({
        variables: {
          uuid: router.query.uuid as string
        }
      })
    }
  }, [router.query, getProductByUUID])
  useEffect(() => {
    if (getProductStatus.loading) {
      Message.loading('Fetching product info!', 'getProductByUUIDLoader')
    } else {
      Message.destroy('getProductByUUIDLoader')
    }
  }, [getProductStatus.loading])
}
