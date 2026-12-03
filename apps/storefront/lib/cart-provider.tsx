import { ReactNode, useCallback, useEffect, useMemo, useState } from 'react'
import { CartContext } from './cart-context'
import type { CartContextValue } from './cart-context'
import { readStoredCart, STORAGE_KEY, writeStoredCart } from './cart-helpers'
import { useCartActions } from './use-cart-actions'
import type { CartLine } from './types'

export function CartProvider({ children }: { children: ReactNode }) {
  const [orderUuid, setOrderUuid] = useState('')
  const [orderNumber, setOrderNumber] = useState('')
  const [lines, setLines] = useState<CartLine[]>([])
  const [shippingUuid, setShippingUuid] = useState('')
  const [shippingPrice, setShippingPrice] = useState(0)
  const [orderTotal, setOrderTotal] = useState(0)
  const [busy, setBusy] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    // Hydrating cart state from localStorage is a one-time sync with an
    // external store, which is exactly what an effect is for.
    try {
      const saved = readStoredCart()
      if (saved) {
        setOrderUuid(saved.orderUuid || '')
        setOrderNumber(saved.orderNumber || '')
        setShippingUuid(saved.shippingUuid || '')
        setShippingPrice(Number(saved.shippingPrice || 0))
        setOrderTotal(Number(saved.orderTotal || 0))
        if (Array.isArray(saved.lines)) setLines(saved.lines)
      }
    } finally {
      setHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return
    writeStoredCart({
      orderUuid,
      orderNumber,
      shippingUuid,
      shippingPrice,
      orderTotal,
      lines
    })
  }, [hydrated, orderUuid, orderNumber, shippingUuid, shippingPrice, orderTotal, lines])

  const subtotal = useMemo(
    () => lines.reduce((sum, line) => sum + Number(line.subtotal || 0), 0),
    [lines]
  )

  const itemCount = useMemo(
    () => lines.reduce((sum, line) => sum + line.quantity, 0),
    [lines]
  )

  const clear = useCallback(() => {
    setOrderUuid('')
    setOrderNumber('')
    setShippingUuid('')
    setShippingPrice(0)
    setOrderTotal(0)
    setLines([])
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  const { add, remove, setQuantity, setShipping } = useCartActions({
    busy,
    lines,
    orderUuid,
    setBusy,
    setLines,
    setOrderNumber,
    setOrderTotal,
    setOrderUuid,
    setShippingPrice,
    setShippingUuid
  })

  const value: CartContextValue = {
    lines,
    orderUuid,
    orderNumber,
    shippingUuid,
    shippingPrice,
    orderTotal,
    subtotal,
    itemCount,
    busy,
    hydrated,
    add,
    setQuantity,
    remove,
    setShipping,
    clear
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
