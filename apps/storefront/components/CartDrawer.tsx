/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { useEffect } from 'react'
import { useCart } from '@/lib/cart'
import { money, safeUrl } from '@/lib/format'
import { useStore } from '@/lib/store'

export default function CartDrawer() {
  const cart = useCart()
  const { isOpen, closeCart } = cart
  const store = useStore()
  const currency = store?.storeCurrency || 'NGN'

  useEffect(() => {
    if (!isOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart()
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [closeCart, isOpen])

  if (!isOpen) return null

  return (
    <div className="drawer-backdrop" role="presentation" onClick={cart.closeCart}>
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="drawer-head">
          <div>
            <p className="eyebrow">Your bag</p>
            <h2>Cart</h2>
          </div>
          <button type="button" className="drawer-close" onClick={cart.closeCart}>
            Close
          </button>
        </div>

        {cart.lines.length === 0 ? (
          <div className="drawer-empty">
            <p>Your cart is empty.</p>
            <Link className="button" href="/products" onClick={cart.closeCart}>
              Start shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="drawer-lines">
              {cart.lines.map((line) => (
                <div className="drawer-line" key={line.id}>
                  <Link
                    href={`/products/${line.slug}`}
                    className="drawer-line-media"
                    onClick={cart.closeCart}
                  >
                    {safeUrl(line.image) ? (
                      <img src={safeUrl(line.image)} alt={line.name} />
                    ) : (
                      <span>{line.name.slice(0, 1)}</span>
                    )}
                  </Link>
                  <div className="drawer-line-body">
                    <Link
                      href={`/products/${line.slug}`}
                      className="drawer-line-name"
                      onClick={cart.closeCart}
                    >
                      {line.name}
                    </Link>
                    <p className="muted">
                      {line.quantity} × {money(line.price, currency)}
                    </p>
                    <div className="drawer-line-actions">
                      <div className="stepper stepper-small">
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
                        className="button-ghost"
                        disabled={cart.busy}
                        onClick={() => void cart.remove(line)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <strong>{money(line.subtotal, currency)}</strong>
                </div>
              ))}
            </div>

            <div className="drawer-foot">
              <div className="summary-row">
                <span>Subtotal</span>
                <strong>{money(cart.subtotal, currency)}</strong>
              </div>
              <p className="muted drawer-note">Delivery and payment are confirmed at checkout.</p>
              <Link className="button" href="/checkout" onClick={cart.closeCart}>
                Checkout
              </Link>
              <Link className="button button-secondary" href="/cart" onClick={cart.closeCart}>
                View cart
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
