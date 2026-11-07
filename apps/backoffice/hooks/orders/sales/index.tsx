import Message from '@/components/Common/Message'
import {
  useDeleteorderMutation,
  useGetallordersQuery
} from '@/graphql/generated/schema'
import { useEffect } from 'react'

// Fetch orders
export const useFetchOrders = () => {
  const { loading, data } = useGetallordersQuery({
    onError: (error) => {
      Message.error(error.message)
    },
    onCompleted: ({ allOrders }) => {
      if (allOrders) {
        console.log(allOrders)
      }
    },
    pollInterval: 1000 * 60 * 10
  })

  useEffect(() => {
    if (loading) {
      Message.loading('Fetching orders', 'getOrdersLoader')
    } else {
      Message.destroy('getOrdersLoader')
    }
  }, [loading])

  return { loading, data }
}

// Delete orders

export const useDeleteOrder = () => {
  /**
   * Delete order
   */
  const [deleteOrder, { loading }] = useDeleteorderMutation({
    onError: (error) => {
      Message.error(error.message)
    },
    onCompleted: ({ deleteOrder }) => {
      if (deleteOrder?.errors) {
        Message.error(deleteOrder.errors[0]?.messages as string)
      }
      if (deleteOrder?.ok) {
        Message.success('Order deleted successfully!')
      }
    },
    refetchQueries: ['GETALLORDERS']
  })

  useEffect(() => {
    if (loading) {
      Message.loading('Deleting order', 'deleteOrderLoader')
    } else {
      Message.destroy('deleteOrderLoader')
    }
  }, [loading])

  const handleDeleteFunc = async (uuid: string): Promise<boolean> => {
    const { data } = await deleteOrder({
      variables: {
        uuid
      }
    })

    if (data?.deleteOrder?.ok) {
      return true
    }
    return false
  }

  return { handleDeleteFunc, loading }
}
