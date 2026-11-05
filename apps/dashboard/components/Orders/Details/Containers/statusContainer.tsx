import { useUpdateOrder } from '@/hooks/orders/sales/updateOrder'
import { useAppSelector } from '@/redux/hooks/hooks'
import React from 'react'
import OrderTimeline from '../Details/OrderTimeline'

const StatusContainer = () => {
  // Read data from redux

  const { orderStatus, uuid } = useAppSelector((state) => state.orders)

  //   Update order

  const { handleUpdateOrderFunc } = useUpdateOrder()

  const handleUpdateOrder = async (status: string) => {
      if(uuid?.length===0){return}
    await handleUpdateOrderFunc(uuid!, { status })
  }

  return (
    <OrderTimeline
      orderStatus={orderStatus}
      handleUpdateOrder={handleUpdateOrder}
    />
  )
}

export default StatusContainer
