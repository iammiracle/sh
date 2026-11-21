import Link from 'next/link'
import { useRef } from 'react'
import ProductCard from './ProductCard'
import type { Product } from '@/lib/types'

export default function ProductRail({
  eyebrow,
  title,
  href,
  products
}: {
  eyebrow?: string
  title: string
  href?: string
  products: Product[]
}) {
  const track = useRef<HTMLDivElement>(null)
  if (!products.length) return null

  const scroll = (direction: -1 | 1) => {
    track.current?.scrollBy({ left: direction * 420, behavior: 'smooth' })
  }

  return (
    <section className="section-tight">
      <div className="shell">
        <div className="section-head">
          <div>
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h2>{title}</h2>
          </div>
          <div className="row">
            {href ? (
              <Link className="button button-secondary button-small" href={href}>
                View all
              </Link>
            ) : null}
            <button
              type="button"
              className="rail-arrow"
              aria-label="Previous products"
              onClick={() => scroll(-1)}
            >
              ←
            </button>
            <button
              type="button"
              className="rail-arrow"
              aria-label="Next products"
              onClick={() => scroll(1)}
            >
              →
            </button>
          </div>
        </div>
        <div className="rail-track" ref={track}>
          {products.map((product) => (
            <div className="rail-item" key={product.uuid}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
