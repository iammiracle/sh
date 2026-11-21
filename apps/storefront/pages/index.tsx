/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import type { GetServerSideProps } from 'next'
import ProductCard from '@/components/ProductCard'
import { StoreHead } from '@/components/Layout'
import { money, initials, safeUrl } from '@/lib/format'
import { catalogProps, CatalogProps } from '@/lib/server'

export default function Home({ store, products, categories, shipping }: CatalogProps) {
  const featured = products.slice(0, 8)
  const currency = store.storeCurrency || 'NGN'
  const banner = safeUrl(store.homepageBannerImagekitUrl)
  const heroProduct = products[2] || products[0]
  const heroImage =
    banner || safeUrl(heroProduct?.media?.[0]?.imagekitUrl) || undefined
  const cheapestShipping = shipping
    .filter((option) => option.visibleOnCheckout)
    .sort((a, b) => Number(a.price || 0) - Number(b.price || 0))[0]

  return (
    <>
      <StoreHead description={`Shop ${store.name} online.`} />

      <section className="home-hero">
        <div className="shell hero-editorial">
          <div className="hero-copy-panel">
            <div className="hero-kicker">
              <span>Independent shop</span>
              <span>
                {store.city || 'Lagos'} / {store.country?.name || 'Nigeria'}
              </span>
            </div>
            <h1>Everyday objects, considered.</h1>
            <p className="lead">
              {store.city
                ? `Small-batch pieces chosen in ${store.city} and packed by hand, for homes that are lived in.`
                : 'Small-batch pieces, chosen for homes that are lived in and packed by hand.'}
            </p>
            <div className="hero-actions">
              <Link className="button" href="/products">
                Shop the collection
              </Link>
              <Link className="button button-secondary" href="/about">
                Our story
              </Link>
            </div>
            {categories.length ? (
              <div className="hero-category-links">
                {categories.slice(0, 3).map((category) => (
                  <Link
                    key={category.uuid}
                    href={`/products?category=${category.slug}`}
                  >
                    {category.name} <span>→</span>
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          <Link
            className="hero-image"
            href={heroProduct ? `/products/${heroProduct.slug}` : '/products'}
          >
            {heroImage ? (
              <img src={heroImage} alt={heroProduct?.name || store.name || ''} />
            ) : (
              <div className="hero-image-fallback">{initials(store.name)}</div>
            )}
            <div className="hero-image-caption">
              <span>Featured piece</span>
              <strong>{heroProduct?.name || store.name}</strong>
              {heroProduct ? <em>{money(heroProduct.price, currency)}</em> : null}
            </div>
          </Link>
        </div>

        <div className="shell hero-meta">
          <div>
            <span>Dispatch</span>
            <strong>{store.city ? `From ${store.city}` : 'Packed by hand'}</strong>
          </div>
          <div>
            <span>Delivery</span>
            <strong>
              {cheapestShipping
                ? `From ${money(cheapestShipping.price, currency)}`
                : 'Shown at checkout'}
            </strong>
          </div>
          <div>
            <span>Payment</span>
            <strong>Secure with Flutterwave</strong>
          </div>
          <div>
            <span>Support</span>
            <strong>{store.phoneNumber || store.businessEmail || 'Talk to us'}</strong>
          </div>
        </div>
      </section>

      {categories.length > 0 ? (
        <section className="section-tight">
          <div className="shell">
            <div className="spread" style={{ marginBottom: '1rem' }}>
              <p className="eyebrow" style={{ margin: 0 }}>
                Browse by category
              </p>
              <Link href="/products" className="muted">
                View everything
              </Link>
            </div>
            <div className="chip-row">
              {categories.slice(0, 8).map((category) => (
                <Link
                  key={category.uuid}
                  className="chip"
                  href={`/products?category=${encodeURIComponent(category.slug)}`}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">Fresh picks</p>
              <h2>New in the shop</h2>
            </div>
            <Link className="button button-secondary" href="/products">
              All products
            </Link>
          </div>

          {featured.length ? (
            <div className="product-grid">
              {featured.map((product) => (
                <ProductCard key={product.uuid} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>The shelves are being stocked</h2>
              <p className="muted">Check back soon for the first products.</p>
            </div>
          )}
        </div>
      </section>

      <section className="section-tight">
        <div className="shell">
          <div className="panel">
            <div className="footer-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <div>
                <p className="eyebrow">Delivery</p>
                <p className="muted" style={{ margin: 0 }}>
                  {cheapestShipping
                    ? `Shipping from ${money(cheapestShipping.price, currency)}.`
                    : 'Delivery options are shown at checkout.'}
                </p>
              </div>
              <div>
                <p className="eyebrow">Payment</p>
                <p className="muted" style={{ margin: 0 }}>
                  Secure card, mobile money and USSD checkout.
                </p>
              </div>
              <div>
                <p className="eyebrow">Questions</p>
                <p className="muted" style={{ margin: 0 }}>
                  {store.phoneNumber || store.businessEmail || 'Contact the shop any time.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const data = await catalogProps(context)
  if (!data) return { notFound: true }
  return { props: data }
}
