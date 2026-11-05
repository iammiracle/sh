import Message from '@/components/Common/Message'
import {
  useDeletecollectionMutation,
  useGetallcollectionsQuery
} from '@/graphql/generated/schema'
import { useEffect } from 'react'

/**
 * Fetching collections
 */

export const useFetchcollections = () => {
  const { loading, data } = useGetallcollectionsQuery({
    fetchPolicy: 'cache-and-network'
  })
  useEffect(() => {
    if (loading) {
      Message.loading('Fetching collections', 'getAllCollectionsLoader')
    } else {
      Message.destroy('getAllCollectionsLoader')
    }
  }, [loading])

  return { loading, data }
}
/**
 * Delete collection
 */
export const useDeleteCollection = () => {
  const [deleteCollection, { loading }] = useDeletecollectionMutation({
    onError: (error) => {
      Message.error(error.message)
    },
    onCompleted: (data) => {
      if (data.deleteCollection?.errors) {
        Message.error(data.deleteCollection.errors[0]?.messages as string)
      }
      if (data.deleteCollection?.ok) {
        Message.success('Collection deleted successfully!')
      }
    },
    refetchQueries: ['GETALLCOLLECTIONS']
  })

  useEffect(() => {
    if (loading) {
      Message.loading('Deleting collection!', 'deleteCollectionMutation')
    } else {
      Message.destroy('deleteCollectionMutation')
    }
  }, [loading])

  const handleDelete = async (uuid: string): Promise<boolean> => {
    const { data } = await deleteCollection({
      variables: {
        uuid
      }
    })

    if (data?.deleteCollection?.ok) {
      return true
    }
    return false
  }

  return { handleDelete, loading }
}
