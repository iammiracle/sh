import { createContext, useContext } from 'react'
import type { CartLine, Product } from './types'

export interface CartContextValue {
  lines: CartLine[]
  orderUuid: string
  orderNumber: string
  shippingUuid: string
  shippingPrice: number
  orderTotal: number
  subtotal: number
  itemCount: number
  busy: boolean
  hydrated: boolean
  add: (product: Product, quantity?: number) => Promise<void>
  setQuantity: (line: CartLine, quantity: number) => Promise<void>
  remove: (line: CartLine) => Promise<void>
  setShipping: (uuid: string, price: number) => Promise<void>
  clear: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)

export function useCart(): CartContextValue {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
