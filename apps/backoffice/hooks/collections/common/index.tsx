import Message from '@/components/Common/Message'
import { useGetcollectionbyuuidLazyQuery } from '@/graphql/generated/schema'
import { useCallback, useEffect } from 'react'

export const useFetchCollectionByUuid = () => {
  /**
   * Fetching collection data.
   */
  const [getCollectionByUUID, { loading, data }] =
    useGetcollectionbyuuidLazyQuery({
      onError: (error) => {
        Message.error(error.message)
      },
      fetchPolicy: 'cache-and-network'
    })

  useEffect(() => {
    if (loading) {
      Message.loading('Fetching collection info!', 'getCollectionByIdLoader')
    } else {
      Message.destroy('getCollectionByIdLoader')
    }
  }, [loading])

  const handleFetchFunc = useCallback(
    async (uuid: string): Promise<boolean> => {
      const { data } = await getCollectionByUUID({ variables: { uuid } })
      if (data?.getCollection) {
        return true
      }

      return false
    },
    [getCollectionByUUID]
  )

  return { loading, data, handleFetchFunc }
}
