import Link from 'next/link'
import type { GetServerSideProps } from 'next'
import { useEffect, useState } from 'react'
import { StoreHead } from '@/components/Layout'
import { useGuestOrderQuery } from '@/graphql/shbackend/gen/schema'
import { money } from '@/lib/format'
import { CoreProps, coreProps } from '@/lib/server'

interface LastOrder {
  uuid: string
  number?: string
  guest?: boolean
  email?: string
}

export default function OrderPage({ store }: CoreProps) {
  const [lastOrder, setLastOrder] = useState<LastOrder | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    // The guest order UUID is a capability: keep it out of URLs and server
    // logs by reading it from this browser's storage instead.
    /* eslint-disable react-hooks/set-state-in-effect */
    try {
      const raw = localStorage.getItem('sh_last_order')
      setLastOrder(raw ? (JSON.parse(raw) as LastOrder) : null)
    } catch {
      localStorage.removeItem('sh_last_order')
    } finally {
      setReady(true)
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [])

  const isGuestOrder = Boolean(lastOrder?.uuid) && lastOrder?.guest !== false
  const { data, loading, error } = useGuestOrderQuery({
    variables: {
      uuid: lastOrder?.uuid || '00000000-0000-0000-0000-000000000000',
      email: lastOrder?.email || null
    },
    skip: !isGuestOrder,
    fetchPolicy: 'network-only',
    errorPolicy: 'all'
  })

  const order = data?.getGuestCustomerOrder
  const currency = store.storeCurrency || 'NGN'

  return (
    <>
      <StoreHead title={order ? `Order ${order.number}` : 'Your order'} />

      <section className="section">
        <div className="shell narrow" style={{ margin: '0 auto' }}>
          {!ready || loading ? (
            <div className="panel">Loading your order…</div>
          ) : lastOrder && lastOrder.guest === false ? (
            <div className="empty-state">
              <h2>This order is in your account</h2>
              <p className="muted">
                Signed-in orders are kept in your account history, not in the guest
                order view.
              </p>
              <Link className="button" href="/account">
                View your orders
              </Link>
            </div>
          ) : !lastOrder ? (
            <div className="empty-state">
              <h2>No recent order in this browser</h2>
              <p className="muted">
                Order links are tied to the browser that placed them. Sign in to see
                your order history, or contact the shop with your order number.
              </p>
              <div className="row" style={{ justifyContent: 'center' }}>
                <Link className="button" href="/account">
                  Your account
                </Link>
                <Link className="button button-secondary" href="/contact">
                  Contact the shop
                </Link>
              </div>
            </div>
          ) : !order ? (
            <div className="empty-state">
              <h2>Order not found</h2>
              <p className="muted">
                {error?.message ||
                  'This order may have been paid for already, or the saved reference is stale.'}
              </p>
              <Link className="button" href="/account">
                Your account
              </Link>
            </div>
          ) : (
            <>
              <div className="section-head">
                <div>
                  <p className="eyebrow">Order {order.number}</p>
                  <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: '0.4rem' }}>
                    {order.status.toLowerCase()}
                  </h1>
                  <p className="muted" style={{ margin: 0 }}>
                    {order.customer?.email ? `For ${order.customer.email}` : 'Guest order'}
                  </p>
                </div>
                <Link className="button button-secondary" href="/products">
                  Keep shopping
                </Link>
              </div>

              <div className="panel">
                {order.lines.map((line) => (
                  <div className="summary-row" key={line.uuid}>
                    <span>
                      {line.product?.name || 'Item'} × {line.quantity}
                    </span>
                    <span>{money(line.priceSubtotal, currency)}</span>
                  </div>
                ))}
                <div className="summary-total">
                  <span>Total</span>
                  <span>{money(order.totalPrice, currency)}</span>
                </div>
              </div>

              {order.shippingAddress ? (
                <div className="panel">
                  <h2 style={{ fontSize: '1.3rem' }}>Delivery</h2>
                  <address style={{ fontStyle: 'normal', color: 'var(--muted)' }}>
                    {order.customer
                      ? `${order.customer.firstName} ${order.customer.lastName}`
                      : ''}
                    <br />
                    {order.shippingAddress.streetAddress}
                    <br />
                    {order.shippingAddress.city}
                    {order.shippingAddress.state ? `, ${order.shippingAddress.state}` : ''}
                    {order.shippingAddress.postalCode
                      ? ` ${order.shippingAddress.postalCode}`
                      : ''}
                    <br />
                    {order.shippingAddress.country?.name}
                  </address>
                </div>
              ) : null}
            </>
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
