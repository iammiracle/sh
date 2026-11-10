import Message from '@/components/Common/Message'
import {
  useCreatecollectionproductMutation,
  useDeletecollectionproductMutation,
  useGetcategoriesandcollectionsQuery
} from '@/graphql/generated/schema'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import {
  addProductCollectionProduct,
  removeProductCollectionProduct
} from '@/redux/products/products.reducer'
import React from 'react'
import Organization from './Organization'

const OrganizationContainer = () => {
  const { data } = useGetcategoriesandcollectionsQuery()
  const dispatch = useAppDispatch()
  const { id, collections } = useAppSelector((state) => state.products.product)

  /**
   * wORK ON COLLECTION PRODUCTS
   */

  const [createCollectionProduct, createCollectionProductStatus] =
    useCreatecollectionproductMutation({
      onError: (error) => {
        Message.error(error.message as string)
      },
      onCompleted: ({ createCollectionProduct }) => {
        if (createCollectionProduct?.errors) {
          Message.error(createCollectionProduct.errors[0]?.messages as string)
        }
        if (createCollectionProduct?.ok) {
          dispatch(
            addProductCollectionProduct({
              id: createCollectionProduct.collectionProduct?.id as string,
              uuid: createCollectionProduct.collectionProduct?.uuid,
              collection: {
                id: createCollectionProduct.collectionProduct?.collection
                  .id as string,
                name: createCollectionProduct.collectionProduct?.collection
                  .name as string
              }
            })
          )
        }
      }
    })

  /**
   * Handle select
   */

  const handleSelect = (e: string) => {
    createCollectionProduct({
      variables: {
        input: {
          collection: e,
          product: id,
          products: []
        }
      }
    })
  }

  /**
   * HandleDeselect
   */
  const [deleteCollectionProduct, deleteCollectionProductStatus] =
    useDeletecollectionproductMutation({
      onError: (error) => {
        Message.error(error.message as string)
      }
    })
  const HandleDeselect = (e: string) => {
    const collection = collections?.filter(
      (collection) => collection.collection.id === e
    )[0]
    deleteCollectionProduct({
      variables: {
        uuid: collection?.uuid
      },
      onCompleted: ({ deleteCollectionProduct }) => {
        if (deleteCollectionProduct?.errors) {
          Message.error(deleteCollectionProduct.errors[0]?.messages as string)
        }
        if (deleteCollectionProduct?.ok) {
          dispatch(
            removeProductCollectionProduct({
              collectionProdUUID: collection?.uuid as string
            })
          )
        }
      }
    })
  }

  return (
    <Organization
      collectionValues={
        collections?.map((collection) => ({
          label: collection.collection.name,
          value: collection.collection.id
        })) || []
      }
      collectionDisabled={
        createCollectionProductStatus.loading ||
        deleteCollectionProductStatus.loading
      }
      handleSelect={handleSelect}
      handleDeSelect={HandleDeselect}
      categories={
        data?.allCategories
          ? data.allCategories.map((category) => ({
              value: category.id,
              label: category.name
            }))
          : []
      }
      collections={
        data?.allCollection
          ? data.allCollection.map((collection) => ({
              value: collection.id,
              label: collection.name
            }))
          : []
      }
      productTypes={
        data?.types?.enumValues
          ? data.types.enumValues.map((type) => ({
              label: type.name,
              value: type.name.toLowerCase()
            }))
          : []
      }
      measurementUnits={
        data?.units?.enumValues
          ? data.units.enumValues.map((unit) => ({
              label: unit.description || unit.name,
              value: unit.name.toLowerCase()
            }))
          : []
      }
    />
  )
}

export default OrganizationContainer
