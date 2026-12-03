/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { money, safeUrl } from '@/lib/format'
import type { Product } from '@/lib/types'

interface HomeFavouritesProps {
  featured: Product[]
  currency: string
}

export default function HomeFavourites({ featured, currency }: HomeFavouritesProps) {
  if (!featured.length) return null

  return (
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
                  <img src={safeUrl(product.media?.[0]?.imagekitUrl)} alt={product.name} />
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
  )
}
