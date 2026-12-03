import Message from '@/components/Common/Message'

import { clearCollectionState } from '@/redux/collections/collections.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'

import React, { useEffect } from 'react'
import Collection from '../Collection'
import useCollectionProductHook from '@/hooks/collections/update/collectionProductHook'
import {
  useFetchCollection,
  useUpdateCollection
} from '@/hooks/collections/update'

const UpdateContainer = () => {
  const values = useAppSelector((state) => state.collections.editCollection)
  const dispatch = useAppDispatch()

  /**
   * Clear collection states on page load
   */
  useEffect(() => {
    dispatch(clearCollectionState())
  }, [dispatch])

  // Fetch collection
  const fetchCollection = useFetchCollection()

  /**
   * Collection products logic
   */
  const { createProducts, deleteProducts } = useAppSelector(
    (state) => state.collections.collectionProducts
  )
  const {
    handleCreateCollectionProduct,
    handleDeleteCollectionProduct,
    loading
  } = useCollectionProductHook()

  // Update collection
  const updateCollectionHook = useUpdateCollection()

  const handleUpdate = async () => {
    /**
     * Save collectionProducts
     */
    if (deleteProducts.length > 0) {
      handleDeleteCollectionProduct()
    }
    if (createProducts.length > 0) {
      handleCreateCollectionProduct()
    }

    if (!values || Object.entries(values).length === 0) {
      return
    }

    await updateCollectionHook.handleUpdateCollectionFunc()
  }

  // Loading  states
  useEffect(() => {
    if (updateCollectionHook.loading || loading) {
      Message.loading('updating the collection', 'updateCollectionLoader')
    } else {
      Message.destroy('updateCollectionLoader')
    }
  }, [updateCollectionHook.loading, loading])

  return (
    <Collection
      handleSave={handleUpdate}
      buttonName={'Update'}
      loading={
        fetchCollection.loading ||
        updateCollectionHook.loading ||
        (Object.keys(values).length === 0 &&
          createProducts.length === 0 &&
          deleteProducts.length === 0)
      }
    />
  )
}

export default UpdateContainer
