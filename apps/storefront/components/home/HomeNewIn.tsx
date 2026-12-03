import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import type { Product } from '@/lib/types'

export default function HomeNewIn({ featured }: { featured: Product[] }) {
  return (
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
  )
}
