/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import type { GetServerSideProps } from 'next'
import { StoreHead } from '@/components/Layout'
import { useCart } from '@/lib/cart'
import { money } from '@/lib/format'
import { CoreProps, coreProps } from '@/lib/server'

export default function CartPage({ store }: CoreProps) {
  const cart = useCart()
  const currency = store.storeCurrency || 'NGN'

  return (
    <>
      <StoreHead title="Cart" />

      <section className="section">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">Your bag</p>
              <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', marginBottom: '0.4rem' }}>
                Cart
              </h1>
              <p className="muted" style={{ margin: 0 }}>
                {cart.itemCount} {cart.itemCount === 1 ? 'item' : 'items'}
                {cart.orderNumber ? ` · order ${cart.orderNumber}` : ''}
              </p>
            </div>
          </div>

          {!cart.hydrated ? null : cart.lines.length === 0 ? (
            <div className="empty-state">
              <h2>Your cart is empty</h2>
              <p className="muted">Find something you like and it will show up here.</p>
              <Link className="button" href="/products">
                Browse the shop
              </Link>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="panel">
                {cart.lines.map((line) => (
                  <div className="cart-line" key={line.id}>
                    <Link href={`/products/${line.slug}`} className="cart-line-media">
                      {line.image ? (
                        <img src={line.image} alt={line.name} />
                      ) : (
                        <span className="product-placeholder">{line.name.slice(0, 1)}</span>
                      )}
                    </Link>

                    <div>
                      <Link href={`/products/${line.slug}`} className="cart-line-title">
                        {line.name}
                      </Link>
                      <p className="muted" style={{ margin: '0.2rem 0 0' }}>
                        {money(line.price, currency)} each
                      </p>
                      <div className="cart-line-controls">
                        <div className="stepper" aria-label={`Quantity for ${line.name}`}>
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            disabled={cart.busy}
                            onClick={() => void cart.setQuantity(line, line.quantity - 1)}
                          >
                            −
                          </button>
                          <span>{line.quantity}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            disabled={cart.busy}
                            onClick={() => void cart.setQuantity(line, line.quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          className="button button-ghost"
                          disabled={cart.busy}
                          onClick={() => void cart.remove(line)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="cart-line-price">{money(line.subtotal, currency)}</div>
                  </div>
                ))}
              </div>

              <aside className="panel">
                <h2 style={{ fontSize: '1.4rem' }}>Order summary</h2>
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>{money(cart.subtotal, currency)}</span>
                </div>
                <div className="summary-row">
                  <span>Delivery</span>
                  <span>{cart.shippingPrice ? money(cart.shippingPrice, currency) : 'At checkout'}</span>
                </div>
                <div className="summary-total">
                  <span>Total</span>
                  <span>{money(cart.orderTotal || cart.subtotal + cart.shippingPrice, currency)}</span>
                </div>
                <Link
                  className="button"
                  href="/checkout"
                  style={{ width: '100%', marginTop: '1.2rem' }}
                >
                  Continue to checkout
                </Link>
                <p className="muted" style={{ fontSize: '0.82rem', marginTop: '0.8rem' }}>
                  Taxes, delivery and payment options are confirmed on the next step.
                </p>
                <Link href="/products" className="muted" style={{ fontSize: '0.85rem' }}>
                  Keep shopping
                </Link>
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
