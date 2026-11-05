import Message from '@/components/Common/Message'
import { useGetallproductsLazyQuery } from '@/graphql/generated/schema'
import { useEffect } from 'react'

export const useFetchAllProducts = () => {
  /**
   * Fetch all products
   */
  const [fetch, { data, loading }] = useGetallproductsLazyQuery({
    fetchPolicy: 'cache-and-network',
    pollInterval: 1000 * 60 * 10
  })
  useEffect(() => {
    if (loading) {
      Message.loading('Fetching products', 'fetchAllProductsLoader')
    } else {
      Message.destroy('fetchAllProductsLoader')
    }
  }, [loading])

  return { loading, data, fetch }
}
