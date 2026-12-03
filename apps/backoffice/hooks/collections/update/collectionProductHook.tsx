import Message from '@/components/Common/Message'
import {
  useCreatecollectionproductMutation,
  useDeletecollectionproductMutation
} from '@/graphql/generated/schema'
import { useAppSelector } from '@/redux/hooks/hooks'
import { useCallback, useEffect, useState } from 'react'

const useCollectionProductHook = () => {
  const { createProducts, deleteProducts } = useAppSelector(
    (state) => state.collections.collectionProducts
  )
  const { id } = useAppSelector((state) => state.collections.collection)

  /**
   * Handle createCollectionProducts
   */

  const [createUUID, setCreateUUID] = useState<string[]>([])

  const [createCollectionProduct, createCollectionProductStatus] =
    useCreatecollectionproductMutation({
      onError: (error) => {
        Message.error(error.message)
      },
      onCompleted: ({ createCollectionProduct }) => {
        if (createCollectionProduct?.errors) {
          Message.error(createCollectionProduct.errors[0]?.messages as string)
        }
        if (createCollectionProduct?.ok) {
          setCreateUUID(
            createUUID.filter(
              (uuid) =>
                createCollectionProduct.collectionProduct?.product.id !== uuid
            )
          )
        }
      }
    })

  const handleCreate = useCallback(() => {
    if (createUUID.length === 0) {
      return
    }
    const prod = createProducts[0]
    createCollectionProduct({
      variables: {
        input: {
          collection: id,
          product: prod.uuid
        }
      }
    })
  }, [createUUID, createProducts, id, createCollectionProduct])

  useEffect(() => {
    handleCreate()
  }, [createUUID, handleCreate])

  const handleCreateCollectionProduct = () => {
    setCreateUUID(createProducts.map((prod) => prod.uuid))
  }

  /**
   * Delete product
   */

  const [deleteUuids, setDeleteUuids] = useState<string[]>([])

  const [deleteCollectionProduct, deleteCollectionProductStatus] =
    useDeletecollectionproductMutation({
      onError: (error) => {
        Message.error(error.message)
      }
    })

  const handleDelete = useCallback(() => {
    if (deleteUuids.length === 0) {
      return
    }

    const prod = deleteUuids[0]
    deleteCollectionProduct({
      variables: {
        uuid: prod
      },
      onCompleted: ({ deleteCollectionProduct }) => {
        if (deleteCollectionProduct?.errors) {
          Message.error(deleteCollectionProduct.errors[0]?.messages as string)
        }
        if (deleteCollectionProduct?.ok) {
          setDeleteUuids(deleteUuids.filter((uuid) => uuid !== prod))
        }
      }
    })
  }, [deleteUuids, deleteCollectionProduct])

  useEffect(() => {
    handleDelete()
  }, [deleteUuids, handleDelete])

  const handleDeleteCollectionProduct = () => {
    setDeleteUuids(deleteProducts.map((prod) => prod.collectionProductUuid!))
  }

  return {
    handleCreateCollectionProduct,
    handleDeleteCollectionProduct,
    loading:
      createCollectionProductStatus.loading ||
      deleteCollectionProductStatus.loading
  }
}

export default useCollectionProductHook
