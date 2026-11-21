/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import type { GetServerSideProps } from 'next'
import ProductCard from '@/components/ProductCard'
import ProductRail from '@/components/ProductRail'
import { StoreHead } from '@/components/Layout'
import { initials, money, safeUrl } from '@/lib/format'
import { catalogProps, CatalogProps } from '@/lib/server'

export default function Home({
  store,
  products,
  categories,
  shipping
}: CatalogProps) {
  const banner = safeUrl(store.homepageBannerImagekitUrl)
  const heroProduct = products[2] || products[0]
  const heroImage =
    banner || safeUrl(heroProduct?.media?.[0]?.imagekitUrl) || undefined
  const promoImage =
    safeUrl(products[1]?.media?.[0]?.imagekitUrl) || heroImage
  const currency = store.storeCurrency || 'NGN'
  const newArrivals = [...products]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0).getTime() -
        new Date(a.createdAt || 0).getTime()
    )
    .slice(0, 8)
  const featured = [...products]
    .sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0))
    .slice(0, 8)
  const cheapestShipping = shipping
    .filter((option) => option.visibleOnCheckout)
    .sort((a, b) => Number(a.price || 0) - Number(b.price || 0))[0]

  const countFor = (slug: string) =>
    products.filter((product) => product.category?.slug === slug).length

  const imageForCategory = (slug: string) =>
    safeUrl(categories.find((category) => category.slug === slug)?.imagekitUrl) ||
    safeUrl(
      products.find((product) => product.category?.slug === slug)?.media?.[0]
        ?.imagekitUrl
    )

  return (
    <>
      <StoreHead description={`Shop ${store.name} online.`} />

      <section className="home-hero">
        <div className="shell hero-editorial">
          <div className="hero-panel">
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
              <img
                src={heroImage}
                alt={heroProduct?.name || store.name || ''}
              />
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

      {categories.length ? (
        <section className="section">
          <div className="shell">
            <div className="section-head">
              <div>
                <p className="eyebrow">Browse the shelves</p>
                <h2>Shop by category</h2>
              </div>
              <Link className="text-link" href="/products">
                All products →
              </Link>
            </div>
            <div className="category-tiles">
              {categories.slice(0, 4).map((category) => {
                const image = imageForCategory(category.slug)
                return (
                  <Link
                    className="category-tile"
                    key={category.uuid}
                    href={`/products?category=${category.slug}`}
                  >
                    {image ? (
                      <img src={image} alt="" />
                    ) : (
                      <div className="category-tile-fallback">
                        {initials(category.name)}
                      </div>
                    )}
                    <div className="category-tile-copy">
                      <span>{countFor(category.slug)} pieces</span>
                      <h3>{category.name}</h3>
                      <em>Explore →</em>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      ) : null}

      <ProductRail
        eyebrow="Just landed"
        title="New in the shop"
        href="/products?sort=newest"
        products={newArrivals}
      />

      <section className="section-tight">
        <div className="promo-split">
          <div className="promo-copy">
            <p className="eyebrow">A slower kind of shopping</p>
            <h2>Fewer things. Better chosen.</h2>
            <p>
              Every piece is packed by hand and sent with care. If you are not
              sure what to pick, ask us — we will help.
            </p>
            <Link className="button button-light" href="/contact">
              Talk to the shop
            </Link>
          </div>
          {promoImage ? (
            <div className="promo-image">
              <img src={promoImage} alt="" />
            </div>
          ) : (
            <div className="promo-mark">{initials(store.name)}</div>
          )}
        </div>
      </section>

      {featured.length ? (
        <section className="section">
          <div className="shell">
            <div className="section-head">
              <div>
                <p className="eyebrow">Customer favourites</p>
                <h2>Most wanted</h2>
              </div>
              <Link className="text-link" href="/products">
                Shop all →
              </Link>
            </div>
            <div className="product-grid">
              {featured.map((product) => (
                <ProductCard key={product.uuid} product={product} />
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="section">
          <div className="shell">
            <div className="empty-state">
              <h2>The shelves are being stocked</h2>
              <p className="muted">Check back soon for the first products.</p>
            </div>
          </div>
        </section>
      )}

      <section className="section-tight">
        <div className="shell">
          <div className="home-contact">
            <div>
              <p className="eyebrow">Questions?</p>
              <h2>We are a message away.</h2>
              <p className="muted">
                Order questions, delivery notes, or help choosing a gift — the
                shop replies personally.
              </p>
            </div>
            <div className="row">
              {store.businessEmail ? (
                <a className="button" href={`mailto:${store.businessEmail}`}>
                  Email the shop
                </a>
              ) : null}
              <Link className="button button-secondary" href="/contact">
                Contact page
              </Link>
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
