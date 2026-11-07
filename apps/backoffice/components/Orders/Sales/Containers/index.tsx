import { useDeleteOrder, useFetchOrders } from '@/hooks/orders/sales'
import { useUpdateOrder } from '@/hooks/orders/sales/updateOrder'
import React from 'react'
import SalesOrder from '../Sales'

const SalesContainer = () => {
  /**
   * Get all orders
   */
  const { data } = useFetchOrders()

  /**
   * Delete orders
   *
   */

  const { handleDeleteFunc } = useDeleteOrder()

  /**
   * Update order
   */
  const updateOrder = useUpdateOrder()

  const handleUpdate = async (uuid: string, status: 'packed' | 'shipped') => {
    await updateOrder.handleUpdateOrderFunc(uuid, { status })
  }

  return (
    <SalesOrder
      handleUpdate={handleUpdate}
      handleDelete={handleDeleteFunc}
      orders={
        data?.allOrders?.map((order) => ({
          date: order.updatedAt as string,
          firstName: order.customer?.firstName as string,
          fullName:
            order.customer?.firstName && order.customer.lastName ? (
              order.customer?.firstName + ' ' + order.customer?.lastName
            ) : (
              <i>Unknown user</i>
            ),
          lastName: order.customer?.lastName as string,

          uuid: order.uuid,
          number:order.number,

          price: order.totalPrice,
          purchased: order.lines.length,
          status: order.status as string
        })) || []
      }
    />
  )
}

export default SalesContainer
