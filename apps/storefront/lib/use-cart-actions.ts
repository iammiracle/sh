import { useCallback } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import { toast } from 'react-toastify'
import {
  useCreateOrderLineMutation,
  useCreateOrderMutation,
  useDeleteOrderLineMutation,
  useUpdateOrderLineMutation,
  useUpdateOrderMutation
} from '@/graphql/shbackend/gen/schema'
import { firstError, lineFromServer } from './cart-helpers'
import type { CartLine, Product } from './types'

interface CartActionState {
  busy: boolean
  lines: CartLine[]
  orderUuid: string
  setBusy: Dispatch<SetStateAction<boolean>>
  setLines: Dispatch<SetStateAction<CartLine[]>>
  setOrderNumber: Dispatch<SetStateAction<string>>
  setOrderTotal: Dispatch<SetStateAction<number>>
  setOrderUuid: Dispatch<SetStateAction<string>>
  setShippingPrice: Dispatch<SetStateAction<number>>
  setShippingUuid: Dispatch<SetStateAction<string>>
}

export function useCartActions({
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
}: CartActionState) {
  const [createOrder] = useCreateOrderMutation()
  const [createOrderLine] = useCreateOrderLineMutation()
  const [updateOrderLine] = useUpdateOrderLineMutation()
  const [deleteOrderLine] = useDeleteOrderLineMutation()
  const [updateOrder] = useUpdateOrderMutation()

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
      } catch (error) {
        toast.error(error instanceof Error ? error.message : 'Could not update the cart.')
      } finally {
        setBusy(false)
      }
    },
    [
      busy,
      createOrder,
      createOrderLine,
      lines,
      orderUuid,
      setBusy,
      setLines,
      setOrderNumber,
      setOrderTotal,
      setOrderUuid,
      updateOrderLine
    ]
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
    [deleteOrderLine, setBusy, setLines, setOrderTotal]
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
    [remove, setBusy, setLines, setOrderTotal, updateOrderLine]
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
    [orderUuid, setBusy, setOrderTotal, setShippingPrice, setShippingUuid, updateOrder]
  )

  return { add, remove, setQuantity, setShipping }
}
