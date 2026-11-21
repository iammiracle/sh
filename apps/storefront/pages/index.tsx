import Link from 'next/link'
import type { GetServerSideProps } from 'next'
import ProductCard from '@/components/ProductCard'
import { StoreHead } from '@/components/Layout'
import { money, initials, safeUrl } from '@/lib/format'
import { catalogProps, CatalogProps } from '@/lib/server'

export default function Home({ store, products, categories, shipping }: CatalogProps) {
  const featured = products.slice(0, 8)
  const currency = store.storeCurrency || 'NGN'
  const cheapestShipping = shipping
    .filter((option) => option.visibleOnCheckout)
    .sort((a, b) => Number(a.price || 0) - Number(b.price || 0))[0]

  return (
    <>
      <StoreHead description={`Shop ${store.name} online.`} />

      <section className="hero">
        <div className="shell hero-grid">
          <div>
            <p className="eyebrow">Independent shop</p>
            <h1>{store.name || 'Good things, thoughtfully made.'}</h1>
            <p className="lead">
              {store.city
                ? `A small shop based in ${store.city}, shipping carefully chosen pieces to your door.`
                : 'A small independent shop, shipping carefully chosen pieces to your door.'}
            </p>
            <div className="hero-actions">
              <Link className="button" href="/products">
                Shop the collection
              </Link>
              <Link className="button button-secondary" href="/about">
                Our story
              </Link>
            </div>
          </div>

          <div className="hero-panel">
            {safeUrl(store.homepageBannerImagekitUrl) ? (
              // The banner is tenant-controlled content, so it is a plain image
              // rather than a build-time asset.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={safeUrl(store.homepageBannerImagekitUrl)} alt="" />
            ) : null}
            <div className="hero-panel-text">
              <span>{initials(store.name)}</span>
              <small>{store.city || 'Made with care'}</small>
            </div>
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
