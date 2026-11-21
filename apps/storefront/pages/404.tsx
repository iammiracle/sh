import Link from 'next/link'
import { StoreHead } from '@/components/Layout'

export default function NotFound() {
  return (
    <>
      <StoreHead title="Page not found" />
      <section className="section">
        <div className="shell narrow text-center" style={{ margin: '0 auto' }}>
          <p className="eyebrow">404</p>
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)' }}>This page is not here</h1>
          <p className="muted">
            The link may be old, or the product may have left the shop.
          </p>
          <div className="row" style={{ justifyContent: 'center', marginTop: '1.5rem' }}>
            <Link className="button" href="/products">
              Browse the shop
            </Link>
            <Link className="button button-secondary" href="/">
              Go home
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
