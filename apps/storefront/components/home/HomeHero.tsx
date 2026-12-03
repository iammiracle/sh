/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { initials, money } from '@/lib/format'
import type { Category, Product, ShippingOption, StoreInfo } from '@/lib/types'

interface HomeHeroProps {
  store: StoreInfo
  heroProduct?: Product
  heroImage?: string
  categories: Category[]
  currency: string
}

export function HomeHero({
  store,
  heroProduct,
  heroImage,
  categories,
  currency
}: HomeHeroProps) {
  return (
    <section className="v6-hero">
      {heroImage ? (
        <img className="v6-hero-bg" src={heroImage} alt="" />
      ) : (
        <div className="v6-hero-bg v6-hero-fallback">{initials(store.name)}</div>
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
              <Link key={category.uuid} href={`/products?category=${category.slug}`}>
                {category.name} <span>→</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

interface HomeProofProps {
  store: StoreInfo
  cheapestShipping?: ShippingOption
  currency: string
}

export function HomeProof({ store, cheapestShipping, currency }: HomeProofProps) {
  return (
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
  )
}
