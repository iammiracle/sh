import { useFetchOrderByUUID } from '@/hooks/orders/details'
import OrdersDetails from '../Details'

const OrderDetailsContainer = () => {
  /**
   * Fetch order data
   */
  useFetchOrderByUUID()

  return <OrdersDetails />
}

export default OrderDetailsContainer
