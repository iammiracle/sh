import {
  useDeleteCollection,
  useFetchcollections
} from '@/hooks/collections/all'
import React from 'react'
import CollectionsList from '../List'

const ListContainer = () => {
  // Fetch all collection
  const { data } = useFetchcollections()

  // Delete collection
  const { handleDelete } = useDeleteCollection()

  return (
    <CollectionsList
      handleDelete={handleDelete}
      data={
        data?.allCollection
          ? data.allCollection.map((collection) => ({
              id: collection.id,
              collectionName: collection.name,
              noOfProducts: collection.products.length,
              availability: '1',
              uuid: collection.uuid
            }))
          : []
      }
    />
  )
}

export default ListContainer
