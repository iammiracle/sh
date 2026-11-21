/* eslint-disable @next/next/no-img-element */
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { FormEvent, ReactNode, useState } from 'react'
import CartDrawer from './CartDrawer'
import { useCart } from '@/lib/cart'
import { initials, money, safeUrl } from '@/lib/format'
import { useCategories, useShipping, useStore } from '@/lib/store'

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
  const favicon = safeUrl(store?.imagekitFaviconUrl)

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta
        name="description"
        content={description || `Shop online at ${name}.`}
      />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      {favicon ? (
        <link rel="icon" href={favicon} />
      ) : (
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      )}
    </Head>
  )
}

export default function Layout({ children }: { children: ReactNode }) {
  const store = useStore()
  const categories = useCategories()
  const shipping = useShipping()
  const cart = useCart()
  const router = useRouter()
  const [search, setSearch] = useState('')
  const brand = store?.brandColor || '#b44a2a'
  const logo = safeUrl(store?.imagekitLogoUrl)
  const currency = store?.storeCurrency || 'NGN'
  const cheapestShipping = shipping
    .filter((option) => option.visibleOnCheckout)
    .sort((a, b) => Number(a.price || 0) - Number(b.price || 0))[0]

  const instagram = safeUrl(store?.instagramUrl)
  const facebook = safeUrl(store?.facebookUrl)
  const twitter = safeUrl(store?.twitterUrl)
  const whatsapp = safeUrl(store?.whatsappUrl)

  const submitSearch = (event: FormEvent) => {
    event.preventDefault()
    const query = search.trim()
    void router.push(query ? `/products?q=${encodeURIComponent(query)}` : '/products')
  }

  const navCategories = categories.slice(0, 7)
  const opening = store?.openingHour?.slice(0, 5)
  const closing = store?.closingHour?.slice(0, 5)

  return (
    <div className="site" style={{ '--brand': brand } as React.CSSProperties}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="announcement">
        <div className="shell announcement-row">
          <span>
            {store?.city ? `Dispatched from ${store.city}` : 'Independent shop'}
            {cheapestShipping
              ? ` · Delivery from ${money(cheapestShipping.price, currency)}`
              : ''}
          </span>
          <span className="announcement-links">
            {store?.phoneNumber ? (
              <a href={`tel:${store.phoneNumber}`}>{store.phoneNumber}</a>
            ) : null}
            <Link href="/contact">Help</Link>
          </span>
        </div>
      </div>

      <header className="site-header">
        <div className="shell header-main">
          <div className="header-left">
            <form className="header-search" onSubmit={submitSearch} role="search">
              <label className="sr-only" htmlFor="site-search">
                Search products
              </label>
              <input
                id="site-search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search for products, collections…"
              />
              <button type="submit">Search</button>
            </form>

            <details className="mobile-menu">
              <summary aria-label="Open menu">Menu</summary>
              <div className="mobile-menu-panel">
                <form className="mobile-search" onSubmit={submitSearch}>
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search products"
                    aria-label="Search products"
                  />
                  <button type="submit">Go</button>
                </form>
                {categories.map((category) => (
                  <Link key={category.uuid} href={`/products?category=${category.slug}`}>
                    {category.name}
                  </Link>
                ))}
                <Link href="/account">Account</Link>
                <Link href="/about">About</Link>
                <Link href="/contact">Contact</Link>
              </div>
            </details>
          </div>

          <Link href="/" className="brand" aria-label={store?.name || 'Home'}>
            {logo ? (
              <img className="brand-logo" src={logo} alt={store?.name || 'Store logo'} />
            ) : (
              <span className="brand-mark">{initials(store?.name)}</span>
            )}
            <span className="brand-name">{store?.name || 'Your store'}</span>
          </Link>

          <div className="header-actions">
            <Link className="header-action" href="/account">
              <span className="action-label">Account</span>
            </Link>
            <button
              type="button"
              className="header-action cart-button"
              aria-label={`Open cart, ${cart.itemCount} items`}
              onClick={cart.openCart}
            >
              <span className="action-label">Cart</span>
              <span className="cart-count">{cart.itemCount}</span>
            </button>
          </div>
        </div>

        <nav className="category-nav" aria-label="Categories">
          <div className="shell category-nav-row">
            <div className="nav-item nav-all">
              <Link href="/products">Shop all</Link>
            </div>
            {navCategories.map((category) => (
              <div className="nav-item" key={category.uuid}>
                <Link href={`/products?category=${category.slug}`}>
                  {category.name}
                  {category.children?.length ? <span className="nav-caret">▾</span> : null}
                </Link>
                {category.children?.length ? (
                  <div className="mega">
                    {category.children.slice(0, 8).map((child) => (
                      <Link
                        key={child.uuid}
                        href={`/products?category=${child.slug}`}
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            <Link className="nav-tail" href="/about">Our story</Link>
            <Link className="nav-tail" href="/contact">Contact</Link>
          </div>
        </nav>
      </header>

      <main id="main" className="site-main">
        {children}
      </main>

      <CartDrawer />

      <footer className="site-footer">
        <div className="shell footer-grid">
          <div className="footer-about">
            <p className="footer-brand">{store?.name || 'Your store'}</p>
            <p>
              {store?.street || 'Independent shop'}
              {store?.city ? `, ${store.city}` : ''}
              {store?.state ? `, ${store.state}` : ''}
            </p>
            {store?.phoneNumber ? <p>{store.phoneNumber}</p> : null}
            {store?.businessEmail ? (
              <p>
                <a href={`mailto:${store.businessEmail}`}>{store.businessEmail}</a>
              </p>
            ) : null}
            {opening && closing ? (
              <p className="footer-hours">
                Open {opening} – {closing}
              </p>
            ) : null}
          </div>

          <div>
            <p className="footer-heading">Shop</p>
            <Link href="/products">All products</Link>
            {categories.slice(0, 4).map((category) => (
              <Link
                key={category.uuid}
                href={`/products?category=${category.slug}`}
              >
                {category.name}
              </Link>
            ))}
          </div>

          <div>
            <p className="footer-heading">Help</p>
            <Link href="/account">Your account</Link>
            <Link href="/cart">Cart</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/about">About</Link>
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
            <p className="footer-note">
              Secure payments by Flutterwave. Card details never touch this
              store.
            </p>
          </div>
        </div>

        <div className="shell footer-bottom">
          <span>
            © {new Date().getFullYear()} {store?.name || 'This store'}
          </span>
          <span className="footer-bottom-links">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <a href={process.env.NEXT_PUBLIC_MARKETING_URL || '#'}>
              Powered by SellHustle
            </a>
          </span>
        </div>
      </footer>
    </div>
  )
}
