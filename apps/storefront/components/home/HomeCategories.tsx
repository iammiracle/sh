/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { initials } from '@/lib/format'
import type { Category } from '@/lib/types'

interface HomeCategoriesProps {
  categories: Category[]
  countFor: (slug: string) => number
  imageForCategory: (slug: string) => string | undefined
}

export default function HomeCategories({
  categories,
  countFor,
  imageForCategory
}: HomeCategoriesProps) {
  if (!categories.length) return null

  return (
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
                  <div className="v6-category-fallback">{initials(category.name)}</div>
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
  )
}
