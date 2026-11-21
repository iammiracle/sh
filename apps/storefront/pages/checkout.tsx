import Link from 'next/link'
import { useRouter } from 'next/router'
import type { GetServerSideProps } from 'next'
import { useEffect, useMemo, useState } from 'react'
import { StoreHead } from '@/components/Layout'
import {
  useCreateAddressMutation,
  useCreateCustomerMutation,
  useSessionQuery,
  useUpdateOrderMutation
} from '@/graphql/shbackend/gen/schema'
import { useCart } from '@/lib/cart'
import { money, safeUrl } from '@/lib/format'
import { openFlutterwave } from '@/lib/flutterwave'
import { CoreProps, coreProps } from '@/lib/server'
import type { CheckoutAddress } from '@/lib/types'

const EMPTY_FORM: CheckoutAddress = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  street: '',
  city: '',
  state: '',
  postalCode: '',
  country: 'NG'
}

const COUNTRIES = [
  ['NG', 'Nigeria'],
  ['GH', 'Ghana'],
  ['KE', 'Kenya'],
  ['ZA', 'South Africa'],
  ['GB', 'United Kingdom'],
  ['US', 'United States']
]

const message = (errors: Array<{ messages?: string | null } | null> | null | undefined) =>
  errors?.map((error) => error?.messages).find(Boolean) || ''

export default function CheckoutPage({ store, shipping }: CoreProps) {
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
  const details: CheckoutAddress = {
    ...form,
    firstName: form.firstName || user?.firstName || '',
    lastName: form.lastName || user?.lastName || '',
    email: form.email || user?.email || '',
    phone: form.phone || user?.phoneNumber || ''
  }
  const currency = store.storeCurrency || 'NGN'
  const options = useMemo(
    () => shipping.filter((option) => option.visibleOnCheckout),
    [shipping]
  )
  const selectedShipping =
    options.find((option) => option.uuid === cart.shippingUuid) || options[0]

  useEffect(() => {
    if (cart.hydrated && !cart.orderUuid) {
      void router.replace('/cart')
    }
  }, [cart.hydrated, cart.orderUuid, router])

  const update = (key: keyof CheckoutAddress, value: string) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const placeOrder = async () => {
    setError('')
    if (!cart.orderUuid || cart.lines.length === 0) {
      setError('Your cart is empty.')
      return
    }

    const required: Array<[keyof CheckoutAddress, string]> = [
      ['firstName', 'first name'],
      ['lastName', 'last name'],
      ['email', 'email address'],
      ['phone', 'phone number'],
      ['street', 'street address'],
      ['city', 'city'],
      ['state', 'state'],
      ['country', 'country']
    ]
    const missing = required.find(([key]) => !String(details[key]).trim())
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

  if (!cart.hydrated) return null

  return (
    <>
      <StoreHead title="Checkout" />

      <section className="section">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">Almost yours</p>
              <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', marginBottom: '0.4rem' }}>
                Checkout
              </h1>
              <p className="muted" style={{ margin: 0 }}>
                {user
                  ? `Signed in as ${user.email}`
                  : 'Guest checkout — no account needed.'}
              </p>
            </div>
            <Link className="button button-secondary" href="/cart">
              Back to cart
            </Link>
          </div>

          {cart.lines.length === 0 ? (
            <div className="empty-state">
              <h2>Your cart is empty</h2>
              <Link className="button" href="/products">
                Browse the shop
              </Link>
            </div>
          ) : (
            <div className="checkout-layout">
              <div>
                {error ? <div className="alert">{error}</div> : null}

                <div className="panel">
                  <h2 style={{ fontSize: '1.4rem' }}>Contact</h2>
                  <div className="form-grid">
                    <div className="field">
                      <label htmlFor="firstName">First name</label>
                      <input
                        id="firstName"
                        className="input"
                        value={form.firstName || user?.firstName || ''}
                        autoComplete="given-name"
                        onChange={(event) => update('firstName', event.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="lastName">Last name</label>
                      <input
                        id="lastName"
                        className="input"
                        value={form.lastName || user?.lastName || ''}
                        autoComplete="family-name"
                        onChange={(event) => update('lastName', event.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="email">Email</label>
                      <input
                        id="email"
                        className="input"
                        type="email"
                        value={form.email || user?.email || ''}
                        autoComplete="email"
                        onChange={(event) => update('email', event.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="phone">Phone</label>
                      <input
                        id="phone"
                        className="input"
                        type="tel"
                        value={form.phone || user?.phoneNumber || ''}
                        autoComplete="tel"
                        onChange={(event) => update('phone', event.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="panel">
                  <h2 style={{ fontSize: '1.4rem' }}>Delivery address</h2>
                  <div className="form-grid">
                    <div className="field field-full">
                      <label htmlFor="street">Street address</label>
                      <input
                        id="street"
                        className="input"
                        value={form.street}
                        autoComplete="street-address"
                        onChange={(event) => update('street', event.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="city">City</label>
                      <input
                        id="city"
                        className="input"
                        value={form.city}
                        autoComplete="address-level2"
                        onChange={(event) => update('city', event.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="state">State / region</label>
                      <input
                        id="state"
                        className="input"
                        value={form.state}
                        autoComplete="address-level1"
                        onChange={(event) => update('state', event.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="postalCode">Postal code</label>
                      <input
                        id="postalCode"
                        className="input"
                        value={form.postalCode}
                        autoComplete="postal-code"
                        onChange={(event) => update('postalCode', event.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="country">Country</label>
                      <select
                        id="country"
                        className="select"
                        value={form.country}
                        autoComplete="country"
                        onChange={(event) => update('country', event.target.value)}
                      >
                        {COUNTRIES.map(([code, name]) => (
                          <option key={code} value={code}>
                            {name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="panel">
                  <h2 style={{ fontSize: '1.4rem' }}>Delivery method</h2>
                  {options.length ? (
                    options.map((option) => (
                      <label className="radio-card" key={option.uuid}>
                        <span>
                          <strong>{option.name}</strong>
                          <small>{option.description || 'Delivery to your address'}</small>
                        </span>
                        <span className="row">
                          <span>{money(option.price, currency)}</span>
                          <input
                            type="radio"
                            name="shipping"
                            checked={selectedShipping?.uuid === option.uuid}
                            onChange={() => void cart.setShipping(option.uuid, Number(option.price || 0))}
                          />
                        </span>
                      </label>
                    ))
                  ) : (
                    <p className="muted" style={{ margin: 0 }}>
                      The shop will arrange delivery after your order.
                    </p>
                  )}
                </div>
              </div>

              <aside className="panel">
                <h2 style={{ fontSize: '1.4rem' }}>Your order</h2>
                {cart.lines.map((line) => (
                  <div className="summary-row" key={line.id}>
                    <span>
                      {line.name} × {line.quantity}
                    </span>
                    <span>{money(line.subtotal, currency)}</span>
                  </div>
                ))}
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>{money(cart.subtotal, currency)}</span>
                </div>
                <div className="summary-row">
                  <span>Delivery</span>
                  <span>
                    {selectedShipping
                      ? money(selectedShipping.price, currency)
                      : 'To be arranged'}
                  </span>
                </div>
                <div className="summary-total">
                  <span>Total</span>
                  <span>
                    {money(
                      cart.subtotal + Number(selectedShipping?.price || 0),
                      currency
                    )}
                  </span>
                </div>

                <button
                  type="button"
                  className="button"
                  style={{ width: '100%', marginTop: '1.2rem' }}
                  onClick={() => void placeOrder()}
                  disabled={placing || cart.busy}
                >
                  {placing ? 'Opening secure payment…' : 'Pay with Flutterwave'}
                </button>
                <p className="muted" style={{ fontSize: '0.8rem', marginTop: '0.8rem' }}>
                  You will pay on Flutterwave. The shop never sees your card details.
                </p>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const data = await coreProps(context)
  if (!data) return { notFound: true }
  return { props: data }
}
