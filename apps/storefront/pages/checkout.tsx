import Link from 'next/link'
import { useRouter } from 'next/router'
import type { GetServerSideProps } from 'next'
import { useEffect } from 'react'
import AddressPanel from '@/components/checkout/AddressPanel'
import ContactPanel from '@/components/checkout/ContactPanel'
import OrderSummary from '@/components/checkout/OrderSummary'
import ShippingPanel from '@/components/checkout/ShippingPanel'
import { StoreHead } from '@/components/Layout'
import { CoreProps, coreProps } from '@/lib/server'
import { useCheckoutOrder } from '@/lib/use-checkout-order'

export default function CheckoutPage({ store, shipping }: CoreProps) {
  const router = useRouter()
  const {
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
  } = useCheckoutOrder({ store, shipping })

  useEffect(() => {
    if (cart.hydrated && !cart.orderUuid) {
      void router.replace('/cart')
    }
  }, [cart.hydrated, cart.orderUuid, router])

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

                <ContactPanel details={details} update={update} />
                <AddressPanel form={form} update={update} />
                <ShippingPanel
                  options={options}
                  selectedShipping={selectedShipping}
                  currency={currency}
                  onSelect={(uuid, price) => void cart.setShipping(uuid, price)}
                />
              </div>

              <OrderSummary
                lines={cart.lines}
                subtotal={cart.subtotal}
                currency={currency}
                selectedShipping={selectedShipping}
                placing={placing}
                busy={cart.busy}
                placeOrder={placeOrder}
              />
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
