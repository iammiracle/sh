export const Status = {
  PACKED: 3,
  SHIPPED: 4,
  DELIVERED: 5,
  CONFIRMED: 1,
  DRAFT: 0,
  CANCELED: -1,
  RETURNED: -2
}

export type OrderStatus = keyof typeof Status

export interface OrderTimeLineProps {
  orderStatus: OrderStatus
  handleUpdateOrder: (status: string) => void
}
