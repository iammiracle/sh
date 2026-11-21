/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import type { GetServerSideProps } from 'next'
import ProductCard from '@/components/ProductCard'
import { StoreHead } from '@/components/Layout'
import { initials, money, safeUrl } from '@/lib/format'
import { catalogProps, CatalogProps } from '@/lib/server'

export default function Home({
  store,
  products,
  categories,
  shipping
}: CatalogProps) {
  const currency = store.storeCurrency || 'NGN'
  const heroProduct = products[2] || products[0]
  const heroImage =
    safeUrl(store.homepageBannerImagekitUrl) ||
    safeUrl(heroProduct?.media?.[0]?.imagekitUrl)
  const promoImage =
    safeUrl(products[1]?.media?.[0]?.imagekitUrl) ||
    safeUrl(products[0]?.media?.[0]?.imagekitUrl)
  const featured = products.slice(0, 8)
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

      <section className="v6-hero">
        {heroImage ? (
          <img className="v6-hero-bg" src={heroImage} alt="" />
        ) : (
          <div className="v6-hero-bg v6-hero-fallback">
            {initials(store.name)}
          </div>
        )}
        <div className="v6-hero-shade" />
        <div className="shell v6-hero-inner">
          <div className="v6-hero-copy">
            <p className="v6-kicker">
              Independent shop <span>/</span> {store.city || 'Lagos'}
            </p>
            <h1>Good things for everyday living.</h1>
            <p>
              {store.city
                ? `Small-batch pieces chosen in ${store.city}, packed by hand and sent with care.`
                : 'Small-batch pieces, chosen with care and packed by hand.'}
            </p>
            <div className="v6-hero-actions">
              <Link className="v6-button v6-button-light" href="/products">
                Shop the collection
              </Link>
              <Link className="v6-button v6-button-outline" href="/about">
                Our story
              </Link>
            </div>
          </div>

          <div className="v6-hero-foot">
            <div className="v6-hero-feature">
              <span>Featured piece</span>
              <strong>{heroProduct?.name || store.name}</strong>
              {heroProduct ? <em>{money(heroProduct.price, currency)}</em> : null}
            </div>
            <div className="v6-hero-categories">
              {categories.slice(0, 3).map((category) => (
                <Link
                  key={category.uuid}
                  href={`/products?category=${category.slug}`}
                >
                  {category.name} <span>→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="v6-proof">
        <div className="shell v6-proof-grid">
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
        <section className="v6-section">
          <div className="shell">
            <div className="v6-section-head">
              <div>
                <p className="v6-label">Shop by category</p>
                <h2>Find your corner of the shop.</h2>
              </div>
              <Link className="v6-arrow-link" href="/products">
                All products →
              </Link>
            </div>
            <div className="v6-category-grid">
              {categories.slice(0, 4).map((category) => {
                const image = imageForCategory(category.slug)
                return (
                  <Link
                    className="v6-category"
                    key={category.uuid}
                    href={`/products?category=${category.slug}`}
                  >
                    {image ? (
                      <img src={image} alt="" />
                    ) : (
                      <div className="v6-category-fallback">
                        {initials(category.name)}
                      </div>
                    )}
                    <div className="v6-category-copy">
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

      <section className="v6-section v6-new-in">
        <div className="shell">
          <div className="v6-section-head">
            <div>
              <p className="v6-label">Just landed</p>
              <h2>New in the shop.</h2>
            </div>
            <Link className="v6-arrow-link" href="/products">
              Shop everything →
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

      <section className="v6-section">
        <div className="v6-editorial">
          <div className="v6-editorial-copy">
            <p className="v6-label">The shop</p>
            <h2>Fewer things. Better chosen.</h2>
            <p>
              We stock a small edit of useful, beautiful objects for the home.
              Every order is packed by hand and sent with care.
            </p>
            <Link className="v6-button v6-button-light" href="/contact">
              Talk to the shop
            </Link>
          </div>
          {promoImage ? (
            <div className="v6-editorial-image">
              <img src={promoImage} alt="" />
            </div>
          ) : (
            <div className="v6-editorial-mark">{initials(store.name)}</div>
          )}
        </div>
      </section>

      {featured.length ? (
        <section className="v6-section">
          <div className="shell">
            <div className="v6-section-head">
              <div>
                <p className="v6-label">Customer favourites</p>
                <h2>Most wanted.</h2>
              </div>
              <Link className="v6-arrow-link" href="/products">
                Shop all →
              </Link>
            </div>
            <div className="v6-list">
              {featured.map((product) => (
                <Link
                  className="v6-list-item"
                  key={product.uuid}
                  href={`/products/${product.slug}`}
                >
                  <span className="v6-list-image">
                    {safeUrl(product.media?.[0]?.imagekitUrl) ? (
                      <img
                        src={safeUrl(product.media?.[0]?.imagekitUrl)}
                        alt={product.name}
                      />
                    ) : (
                      <em>{product.name.slice(0, 1)}</em>
                    )}
                  </span>
                  <span className="v6-list-copy">
                    <span>{product.category?.name || 'Shop'}</span>
                    <strong>{product.name}</strong>
                    <em>{money(product.price, currency)}</em>
                  </span>
                  <span className="v6-list-arrow">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="v6-section">
        <div className="shell">
          <div className="v6-contact">
            <div>
              <p className="v6-label">Questions?</p>
              <h2>We are a message away.</h2>
              <p>
                Order questions, delivery notes, or help choosing a gift — the
                shop replies personally.
              </p>
            </div>
            <div className="v6-contact-actions">
              {store.businessEmail ? (
                <a className="v6-button" href={`mailto:${store.businessEmail}`}>
                  Email the shop
                </a>
              ) : null}
              <Link className="v6-button v6-button-dark" href="/contact">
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
