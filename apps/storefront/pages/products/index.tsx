import type { GetServerSideProps } from 'next'
import { useRouter } from 'next/router'
import { useMemo, useState } from 'react'
import ProductCard from '@/components/ProductCard'
import { StoreHead } from '@/components/Layout'
import { catalogProps, CatalogProps } from '@/lib/server'

type Sort = 'newest' | 'price-asc' | 'price-desc' | 'name'

export default function Products({ products, categories, store }: CatalogProps) {
  const router = useRouter()
  const [category, setCategory] = useState(
    typeof router.query.category === 'string' ? router.query.category : ''
  )
  const [query, setQuery] = useState(
    typeof router.query.q === 'string' ? router.query.q : ''
  )
  const [sort, setSort] = useState<Sort>(
    (typeof router.query.sort === 'string' ? router.query.sort : 'newest') as Sort
  )

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return products
      .filter((product) => {
        if (category && product.category?.slug !== category) return false
        if (!needle) return true
        const haystack = [
          product.name,
          product.description,
          product.category?.name,
          ...(product.tags || []).map((tag) => tag.tag)
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
        return haystack.includes(needle)
      })
      .sort((a, b) => {
        if (sort === 'price-asc') return Number(a.price || 0) - Number(b.price || 0)
        if (sort === 'price-desc') return Number(b.price || 0) - Number(a.price || 0)
        if (sort === 'name') return a.name.localeCompare(b.name)
        return 0
      })
  }, [category, products, query, sort])

  const updateUrl = (next: { category?: string; q?: string; sort?: string }) => {
    const params = {
      ...(next.category ? { category: next.category } : {}),
      ...(next.q ? { q: next.q } : {}),
      ...(next.sort && next.sort !== 'newest' ? { sort: next.sort } : {})
    }
    void router.replace({ pathname: '/products', query: params }, undefined, {
      shallow: true
    })
  }

  return (
    <>
      <StoreHead title="Shop" description={`Browse every product at ${store.name}.`} />

      <section className="section">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">The shop</p>
              <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', marginBottom: '0.4rem' }}>
                Everything in store
              </h1>
              <p className="muted" style={{ margin: 0 }}>
                {products.length} {products.length === 1 ? 'product' : 'products'} ready to ship.
              </p>
            </div>
          </div>

          <div className="filters">
            <div className="field">
              <label htmlFor="search">Search</label>
              <input
                id="search"
                className="input"
                value={query}
                placeholder="Search products"
                onChange={(event) => {
                  setQuery(event.target.value)
                  updateUrl({ category, q: event.target.value, sort })
                }}
              />
            </div>

            <div className="field">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                className="select"
                value={category}
                onChange={(event) => {
                  setCategory(event.target.value)
                  updateUrl({ category: event.target.value, q: query, sort })
                }}
              >
                <option value="">All categories</option>
                {categories.map((item) => (
                  <option key={item.uuid} value={item.slug}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="sort">Sort</label>
              <select
                id="sort"
                className="select"
                value={sort}
                onChange={(event) => {
                  const value = event.target.value as Sort
                  setSort(value)
                  updateUrl({ category, q: query, sort: value })
                }}
              >
                <option value="newest">Featured</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="name">Name</option>
              </select>
            </div>
          </div>

          {filtered.length ? (
            <div className="product-grid">
              {filtered.map((product) => (
                <ProductCard key={product.uuid} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>No products match that</h2>
              <p className="muted">Try another search or clear the category filter.</p>
              <button
                type="button"
                className="button button-secondary"
                onClick={() => {
                  setQuery('')
                  setCategory('')
                  updateUrl({})
                }}
              >
                Clear filters
              </button>
            </div>
          )}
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
