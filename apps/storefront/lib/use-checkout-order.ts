import { useRouter } from 'next/router'
import { useMemo, useState } from 'react'
import {
  useCreateAddressMutation,
  useCreateCustomerMutation,
  useSessionQuery,
  useUpdateOrderMutation
} from '@/graphql/shbackend/gen/schema'
import { useCart } from './cart'
import { detailsFromForm, EMPTY_FORM, message, REQUIRED_FIELDS } from './checkout'
import { safeUrl } from './format'
import { openFlutterwave } from './flutterwave'
import type { CoreProps } from './server'
import type { CheckoutAddress } from './types'

export function useCheckoutOrder({ store, shipping }: Pick<CoreProps, 'store' | 'shipping'>) {
  const router = useRouter()
  const cart = useCart()
  const [form, setForm] = useState<CheckoutAddress>(EMPTY_FORM)
  const [error, setError] = useState('')
  const [placing, setPlacing] = useState(false)

  const { data: sessionData } = useSessionQuery({
    fetchPolicy: 'network-only',
    errorPolicy: 'ignore'
  })
  const [createCustomer] = useCreateCustomerMutation()
  const [createAddress] = useCreateAddressMutation()
  const [updateOrder] = useUpdateOrderMutation()

  const user = sessionData?.myUserInfo
  const details = detailsFromForm(form, user)
  const currency = store.storeCurrency || 'NGN'
  const options = useMemo(
    () => shipping.filter((option) => option.visibleOnCheckout),
    [shipping]
  )
  const selectedShipping =
    options.find((option) => option.uuid === cart.shippingUuid) || options[0]

  const update = (key: keyof CheckoutAddress, value: string) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const placeOrder = async () => {
    setError('')
    if (!cart.orderUuid || cart.lines.length === 0) {
      setError('Your cart is empty.')
      return
    }

    const missing = REQUIRED_FIELDS.find(([key]) => !String(details[key]).trim())
    if (missing) {
      setError(`Please enter your ${missing[1]}.`)
      return
    }

    const publicKey = process.env.NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY
    if (!publicKey) {
      setError('Payment is not configured for this store yet.')
      return
    }

    setPlacing(true)
    try {
      let customerUuid = user?.customer?.uuid || ''

      if (!customerUuid) {
        const { data, errors } = await createCustomer({
          variables: {
            input: {
              email: details.email,
              firstName: details.firstName,
              lastName: details.lastName,
              phoneNumber: details.phone
            }
          }
        })
        if (errors?.length) throw new Error(errors[0].message)
        const created = data?.createCustomer
        if (!created?.ok || !created.customer) {
          throw new Error(message(created?.errors) || 'Could not save your details.')
        }
        customerUuid = created.customer.uuid
      }

      const addressResult = await createAddress({
        variables: {
          input: {
            addressType: 'shipping',
            streetAddress: details.street,
            city: details.city,
            state: details.state,
            postalCode: details.postalCode,
            country: details.country,
            phone: details.phone,
            customer: customerUuid
          }
        }
      })
      if (addressResult.errors?.length) throw new Error(addressResult.errors[0].message)
      const address = addressResult.data?.createAddress
      if (!address?.ok || !address.address) {
        throw new Error(message(address?.errors) || 'Could not save your address.')
      }

      const orderResult = await updateOrder({
        variables: {
          uuid: cart.orderUuid,
          input: {
            billingAddress: address.address.uuid,
            shippingAddress: address.address.uuid,
            customer: customerUuid,
            ...(selectedShipping ? { shipping: selectedShipping.uuid } : {})
          }
        }
      })
      if (orderResult.errors?.length) throw new Error(orderResult.errors[0].message)
      const updated = orderResult.data?.updateOrder
      if (!updated?.ok || !updated.order) {
        throw new Error(message(updated?.errors) || 'Could not prepare your order.')
      }

      const total = Number(updated.order.totalPrice || 0)
      if (total <= 0) throw new Error('This order has no payable total.')

      localStorage.setItem(
        'sh_last_order',
        JSON.stringify({
          uuid: cart.orderUuid,
          number: updated.order.number,
          guest: !user,
          email: details.email
        })
      )

      await openFlutterwave(
        {
          public_key: publicKey,
          tx_ref: cart.orderUuid,
          amount: total,
          currency,
          payment_options: 'card,mobilemoney,ussd',
          customer: {
            email: details.email,
            phone_number: details.phone,
            name: `${details.firstName} ${details.lastName}`.trim()
          },
          customizations: {
            title: store.name || 'Checkout',
            description: 'Thanks for shopping with us',
            logo: safeUrl(store.imagekitLogoUrl) || ''
          },
          meta: {
            store_uuid: store.uuid,
            order_uuid: cart.orderUuid
          }
        },
        {
          onSuccess: (response) => {
            void router.push({
              pathname: '/verify-payment',
              query: {
                tx_ref: response.tx_ref,
                transaction_id: String(response.transaction_id),
                status: response.status
              }
            })
          },
          onClose: () => setPlacing(false)
        }
      )
    } catch (placeError) {
      setPlacing(false)
      setError(placeError instanceof Error ? placeError.message : 'Could not start payment.')
    }
  }

  return {
    cart,
    user,
    form,
    details,
    update,
    error,
    placing,
    currency,
    options,
    selectedShipping,
    placeOrder
  }
}
