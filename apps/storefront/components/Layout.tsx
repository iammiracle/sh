/* eslint-disable @next/next/no-img-element */
import Head from 'next/head'
import Link from 'next/link'
import { ReactNode } from 'react'
import { useCart } from '@/lib/cart'
import { initials, safeUrl } from '@/lib/format'
import { useStore } from '@/lib/store'

export function StoreHead({
  title,
  description
}: {
  title?: string
  description?: string
}) {
  const store = useStore()
  const name = store?.name || 'SellHustle store'
  const pageTitle = title ? `${title} | ${name}` : name

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta
        name="description"
        content={description || `Shop online at ${name}.`}
      />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      {safeUrl(store?.imagekitFaviconUrl) ? (
        <link rel="icon" href={safeUrl(store?.imagekitFaviconUrl)} />
      ) : (
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      )}
    </Head>
  )
}

export default function Layout({ children }: { children: ReactNode }) {
  const store = useStore()
  const cart = useCart()
  const brand = store?.brandColor || '#b44a2a'
  const logo = safeUrl(store?.imagekitLogoUrl)
  const instagram = safeUrl(store?.instagramUrl)
  const facebook = safeUrl(store?.facebookUrl)
  const twitter = safeUrl(store?.twitterUrl)
  const whatsapp = safeUrl(store?.whatsappUrl)

  return (
    <div className="site" style={{ '--brand': brand } as React.CSSProperties}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="shell header-row">
          <Link href="/" className="brand" aria-label={store?.name || 'Home'}>
            {logo ? (
              <img className="brand-logo" src={logo} alt={store?.name || 'Store logo'} />
            ) : (
              <span className="brand-mark">{initials(store?.name)}</span>
            )}
            <span className="brand-name">{store?.name || 'Your store'}</span>
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            <Link href="/products">Shop</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/account">Account</Link>
          </nav>

          <div className="header-actions">
            <Link className="cart-link" href="/cart" aria-label={`Cart, ${cart.itemCount} items`}>
              Cart
              <span className="cart-count">{cart.itemCount}</span>
            </Link>
            <details className="mobile-menu">
              <summary aria-label="Open menu">Menu</summary>
              <div className="mobile-menu-panel">
                <Link href="/products">Shop</Link>
                <Link href="/about">About</Link>
                <Link href="/contact">Contact</Link>
                <Link href="/account">Account</Link>
              </div>
            </details>
          </div>
        </div>
      </header>

      <main id="main" className="site-main">
        {children}
      </main>

      <footer className="site-footer">
        <div className="shell footer-grid">
          <div>
            <p className="footer-brand">{store?.name || 'Your store'}</p>
            <p className="muted">
              {store?.street || 'Independent shop'}
              {store?.city ? `, ${store.city}` : ''}
              {store?.state ? `, ${store.state}` : ''}
            </p>
            {store?.phoneNumber ? <p className="muted">{store.phoneNumber}</p> : null}
            {store?.businessEmail ? (
              <p className="muted">
                <a href={`mailto:${store.businessEmail}`}>{store.businessEmail}</a>
              </p>
            ) : null}
          </div>

          <div>
            <p className="footer-heading">Shop</p>
            <Link href="/products">All products</Link>
            <Link href="/cart">Cart</Link>
            <Link href="/account">Orders</Link>
          </div>

          <div>
            <p className="footer-heading">Information</p>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>

          <div>
            <p className="footer-heading">Follow</p>
            {instagram ? (
              <a href={instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
            ) : null}
            {facebook ? (
              <a href={facebook} target="_blank" rel="noreferrer">
                Facebook
              </a>
            ) : null}
            {twitter ? (
              <a href={twitter} target="_blank" rel="noreferrer">
                X / Twitter
              </a>
            ) : null}
            {whatsapp ? (
              <a href={whatsapp} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            ) : null}
          </div>
        </div>

        <div className="shell footer-bottom">
          <span>© {new Date().getFullYear()} {store?.name || 'This store'}</span>
          <a href={process.env.NEXT_PUBLIC_MARKETING_URL || '#'}>Powered by SellHustle</a>
        </div>
      </footer>
    </div>
  )
}
