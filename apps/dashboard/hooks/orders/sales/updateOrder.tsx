import Message from '@/components/Common/Message'
import { useUpdateorderMutation } from '@/graphql/generated/schema'
import { useEffect } from 'react'

interface Props {
  status: string
}

export const useUpdateOrder = () => {
  const [updateOrder, { loading }] = useUpdateorderMutation({
    onError: (error) => {
      Message.error(error.message)
    },
    onCompleted: ({ updateOrder }) => {
      if (updateOrder?.errors) {
        Message.error(updateOrder.errors[0]?.messages as string)
      }
      if (updateOrder?.ok) {
        Message.success('Order updated successfully!')
      }
    },
    refetchQueries: ['GETALLORDERS']
  })

  useEffect(() => {
    if (loading) {
      Message.loading('Updating order', 'updateOrderLoader')
    } else {
      Message.destroy('updateOrderLoader')
    }
  }, [loading])

  const handleUpdateOrderFunc = async (
    uuid: string,
    values?: Props
  ): Promise<boolean> => {
    const { data } = await updateOrder({
      variables: {
        uuid,
        input: {
          status: values?.status
        }
      }
    })

    if (data?.updateOrder?.ok) {
      return true
    }

    return false
  }

  return { loading, handleUpdateOrderFunc }
}
