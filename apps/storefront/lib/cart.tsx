import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react'
import { toast } from 'react-toastify'
import {
  useCreateOrderLineMutation,
  useCreateOrderMutation,
  useDeleteOrderLineMutation,
  useUpdateOrderLineMutation,
  useUpdateOrderMutation
} from '@/graphql/shbackend/gen/schema'
import type { CartLine, Product } from './types'

const STORAGE_KEY = 'sh_cart_v1'

interface CartContextValue {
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
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  add: (product: Product, quantity?: number) => Promise<void>
  setQuantity: (line: CartLine, quantity: number) => Promise<void>
  remove: (line: CartLine) => Promise<void>
  setShipping: (uuid: string, price: number) => Promise<void>
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

const lineFromServer = (
  line: {
    uuid: string
    quantity: number
    priceSubtotal: unknown
    product?: {
      uuid: unknown
      name?: string
      slug?: string
      price?: number | null
      qtyOnHand?: number | null
      media?: Array<{ imagekitUrl: string }> | null
    } | null
  },
  fallback?: Product
): CartLine => ({
  id: line.uuid,
  productUuid: String(line.product?.uuid || fallback?.uuid || ''),
  slug: line.product?.slug || fallback?.slug || '',
  name: line.product?.name || fallback?.name || 'Item',
  price: Number(line.product?.price ?? fallback?.price ?? 0),
  quantity: line.quantity,
  subtotal: Number(line.priceSubtotal ?? 0),
  image: line.product?.media?.[0]?.imagekitUrl || fallback?.media?.[0]?.imagekitUrl,
  maxQuantity: line.product?.qtyOnHand ?? fallback?.qtyOnHand ?? undefined
})

const firstError = (
  errors: Array<{ messages?: string | null } | null> | null | undefined
): string | null => {
  for (const error of errors || []) {
    if (error?.messages) return error.messages
  }
  return null
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [orderUuid, setOrderUuid] = useState('')
  const [orderNumber, setOrderNumber] = useState('')
  const [lines, setLines] = useState<CartLine[]>([])
  const [shippingUuid, setShippingUuid] = useState('')
  const [shippingPrice, setShippingPrice] = useState(0)
  const [orderTotal, setOrderTotal] = useState(0)
  const [busy, setBusy] = useState(false)
  const [hydrated, setHydrated] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  const [createOrder] = useCreateOrderMutation()
  const [createOrderLine] = useCreateOrderLineMutation()
  const [updateOrderLine] = useUpdateOrderLineMutation()
  const [deleteOrderLine] = useDeleteOrderLineMutation()
  const [updateOrder] = useUpdateOrderMutation()

  useEffect(() => {
    // Hydrating cart state from localStorage is a one-time sync with an
    // external store, which is exactly what an effect is for.
    /* eslint-disable react-hooks/set-state-in-effect */
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const saved = JSON.parse(raw) as {
          orderUuid?: string
          orderNumber?: string
          shippingUuid?: string
          shippingPrice?: number
          orderTotal?: number
          lines?: CartLine[]
        }
        setOrderUuid(saved.orderUuid || '')
        setOrderNumber(saved.orderNumber || '')
        setShippingUuid(saved.shippingUuid || '')
        setShippingPrice(Number(saved.shippingPrice || 0))
        setOrderTotal(Number(saved.orderTotal || 0))
        if (Array.isArray(saved.lines)) setLines(saved.lines)
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY)
    } finally {
      setHydrated(true)
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [])

  useEffect(() => {
    if (!hydrated) return
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        orderUuid,
        orderNumber,
        shippingUuid,
        shippingPrice,
        orderTotal,
        lines
      })
    )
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

  const add = useCallback(
    async (product: Product, quantity = 1) => {
      if (busy) return
      setBusy(true)
      try {
        const existing = lines.find((line) => line.productUuid === product.uuid)
        if (existing) {
          const nextQuantity = existing.quantity + quantity
          if (nextQuantity > Number(product.qtyOnHand ?? nextQuantity)) {
            throw new Error('That is more than the shop has in stock.')
          }
          const { data, errors } = await updateOrderLine({
            variables: {
              uuid: existing.id,
              input: { product: product.uuid, quantity: nextQuantity }
            }
          })
          if (errors?.length) throw new Error(errors[0].message)
          const result = data?.updateOrderLine
          if (!result?.ok) throw new Error(firstError(result?.errors) || 'Could not update the cart.')

          const updated = result.orderLine
          setLines((current) =>
            current.map((line) =>
              line.id === existing.id
                ? {
                    ...line,
                    quantity: updated?.quantity ?? nextQuantity,
                    subtotal: Number(updated?.priceSubtotal ?? line.subtotal)
                  }
                : line
            )
          )
          if (updated?.order?.totalPrice) setOrderTotal(Number(updated.order.totalPrice))
          setIsOpen(true)
          return
        }

        if (!orderUuid) {
          const { data, errors } = await createOrder({
            variables: {
              input: {
                languageCode: 'en',
                orderLines: [{ product: product.uuid, quantity }]
              }
            }
          })
          if (errors?.length) throw new Error(errors[0].message)
          const result = data?.createOrder
          if (!result?.ok || !result.order) {
            throw new Error(firstError(result?.errors) || 'Could not start the cart.')
          }

          const created = result.order
          setOrderUuid(created.uuid)
          setOrderNumber(created.number)
          setOrderTotal(Number(created.totalPrice || 0))
          setLines(created.lines.map((line) => lineFromServer(line, product)))
          setIsOpen(true)
          return
        }

        const { data, errors } = await createOrderLine({
          variables: {
            input: { order: orderUuid, product: product.uuid, quantity }
          }
        })
        if (errors?.length) throw new Error(errors[0].message)
        const result = data?.createOrderLine
        if (!result?.ok || !result.orderLine) {
          throw new Error(firstError(result?.errors) || 'Could not add that item.')
        }

        const newLine = lineFromServer(result.orderLine, product)
        setLines((current) => [...current, newLine])
        if (result.orderLine.order?.totalPrice) {
          setOrderTotal(Number(result.orderLine.order.totalPrice))
        }
        setIsOpen(true)
      } catch (error) {
        toast.error(error instanceof Error ? error.message : 'Could not update the cart.')
      } finally {
        setBusy(false)
      }
    },
    [busy, createOrder, createOrderLine, lines, orderUuid, updateOrderLine]
  )

  const remove = useCallback(
    async (line: CartLine) => {
      setBusy(true)
      try {
        const { data, errors } = await deleteOrderLine({ variables: { uuid: line.id } })
        if (errors?.length) throw new Error(errors[0].message)
        if (!data?.deleteOrderLine?.ok) {
          throw new Error(firstError(data?.deleteOrderLine?.errors) || 'Could not remove that item.')
        }
        setLines((current) => current.filter((item) => item.id !== line.id))
        setOrderTotal((current) => Math.max(0, current - line.subtotal))
      } catch (error) {
        toast.error(error instanceof Error ? error.message : 'Could not remove that item.')
      } finally {
        setBusy(false)
      }
    },
    [deleteOrderLine]
  )

  const setQuantity = useCallback(
    async (line: CartLine, quantity: number) => {
      if (quantity < 1) {
        await remove(line)
        return
      }
      if (line.maxQuantity && quantity > line.maxQuantity) {
        toast.error('That is more than the shop has in stock.')
        return
      }

      setBusy(true)
      try {
        const { data, errors } = await updateOrderLine({
          variables: {
            uuid: line.id,
            input: { product: line.productUuid, quantity }
          }
        })
        if (errors?.length) throw new Error(errors[0].message)
        const result = data?.updateOrderLine
        if (!result?.ok || !result.orderLine) {
          throw new Error(firstError(result?.errors) || 'Could not update that item.')
        }
        setLines((current) =>
          current.map((item) =>
            item.id === line.id
              ? {
                  ...item,
                  quantity: result.orderLine?.quantity ?? quantity,
                  subtotal: Number(result.orderLine?.priceSubtotal ?? item.subtotal)
                }
              : item
          )
        )
        if (result.orderLine.order?.totalPrice) {
          setOrderTotal(Number(result.orderLine.order.totalPrice))
        }
      } catch (error) {
        toast.error(error instanceof Error ? error.message : 'Could not update that item.')
      } finally {
        setBusy(false)
      }
    },
    [remove, updateOrderLine]
  )

  const setShipping = useCallback(
    async (uuid: string, price: number) => {
      if (!orderUuid) {
        setShippingUuid(uuid)
        setShippingPrice(price)
        return
      }
      setBusy(true)
      try {
        const { data, errors } = await updateOrder({
          variables: { uuid: orderUuid, input: { shipping: uuid } }
        })
        if (errors?.length) throw new Error(errors[0].message)
        const result = data?.updateOrder
        if (!result?.ok || !result.order) {
          throw new Error(firstError(result?.errors) || 'Could not set the delivery option.')
        }
        setShippingUuid(uuid)
        setShippingPrice(price)
        setOrderTotal(Number(result.order.totalPrice || 0))
      } catch (error) {
        toast.error(error instanceof Error ? error.message : 'Could not set the delivery option.')
      } finally {
        setBusy(false)
      }
    },
    [orderUuid, updateOrder]
  )

  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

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
    isOpen,
    openCart,
    closeCart,
    add,
    setQuantity,
    remove,
    setShipping,
    clear
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
