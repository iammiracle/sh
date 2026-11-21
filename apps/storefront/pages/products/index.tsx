import Link from 'next/link'
import type { GetServerSideProps } from 'next'
import { useRouter } from 'next/router'
import { useEffect, useMemo, useState } from 'react'
import ProductCard from '@/components/ProductCard'
import { StoreHead } from '@/components/Layout'
import { catalogProps, CatalogProps } from '@/lib/server'

type Sort = 'newest' | 'price-asc' | 'price-desc' | 'rating' | 'name'

const PAGE_SIZE = 9

export default function Products({ products, categories, store }: CatalogProps) {
  const router = useRouter()
  const [query, setQuery] = useState(
    typeof router.query.q === 'string' ? router.query.q : ''
  )
  const [category, setCategory] = useState(
    typeof router.query.category === 'string' ? router.query.category : ''
  )
  const [sort, setSort] = useState<Sort>(
    (typeof router.query.sort === 'string' ? router.query.sort : 'newest') as Sort
  )
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [inStock, setInStock] = useState(false)
  const [page, setPage] = useState(1)

  useEffect(() => {
    // The header search and category navigation reuse this page, so pull the
    // new query string in without remounting the component.
    /* eslint-disable react-hooks/set-state-in-effect */
    setQuery(typeof router.query.q === 'string' ? router.query.q : '')
    setCategory(
      typeof router.query.category === 'string' ? router.query.category : ''
    )
    setSort(
      (typeof router.query.sort === 'string'
        ? router.query.sort
        : 'newest') as Sort
    )
    setPage(1)
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [router.query.category, router.query.q, router.query.sort])

  const countFor = (slug: string) =>
    products.filter((product) => product.category?.slug === slug).length

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const min = minPrice ? Number(minPrice) : 0
    const max = maxPrice ? Number(maxPrice) : Number.POSITIVE_INFINITY

    return products
      .filter((product) => {
        if (category && product.category?.slug !== category) return false
        if (inStock && Number(product.qtyOnHand ?? 0) < 1) return false
        const price = Number(product.price || 0)
        if (price < min || price > max) return false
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
        if (sort === 'rating') return Number(b.rating || 0) - Number(a.rating || 0)
        if (sort === 'name') return a.name.localeCompare(b.name)
        return (
          new Date(b.createdAt || 0).getTime() -
          new Date(a.createdAt || 0).getTime()
        )
      })
  }, [category, inStock, maxPrice, minPrice, products, query, sort])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount)
  const visible = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )

  const resetPage = () => setPage(1)
  const clearFilters = () => {
    setQuery('')
    setCategory('')
    setMinPrice('')
    setMaxPrice('')
    setInStock(false)
    setSort('newest')
    setPage(1)
  }
  const activeFilters = [
    category ? categories.find((item) => item.slug === category)?.name : '',
    query ? `“${query}”` : '',
    minPrice ? `From ${minPrice}` : '',
    maxPrice ? `Up to ${maxPrice}` : '',
    inStock ? 'In stock' : ''
  ].filter(Boolean)

  return (
    <>
      <StoreHead title="Shop" description={`Browse every product at ${store.name}.`} />

      <div className="page-banner">
        <div className="shell">
          <p className="muted">
            <Link href="/">Home</Link> / Shop
          </p>
          <h1>Everything in store</h1>
          <p className="muted">
            {filtered.length} {filtered.length === 1 ? 'product' : 'products'} ready to ship
          </p>
        </div>
      </div>

      <section className="section-tight">
        <div className="shell listing-layout">
          <aside className="filter-panel">
            <div className="filter-head">
              <h2>Filters</h2>
              <button type="button" className="button-ghost" onClick={clearFilters}>
                Clear
              </button>
            </div>

            <div className="filter-group">
              <h3>Categories</h3>
              <button
                type="button"
                className={`filter-category ${category === '' ? 'is-active' : ''}`}
                onClick={() => {
                  setCategory('')
                  resetPage()
                }}
              >
                All products <span>{products.length}</span>
              </button>
              {categories.map((item) => (
                <button
                  key={item.uuid}
                  type="button"
                  className={`filter-category ${category === item.slug ? 'is-active' : ''}`}
                  onClick={() => {
                    setCategory(item.slug)
                    resetPage()
                  }}
                >
                  {item.name} <span>{countFor(item.slug)}</span>
                </button>
              ))}
            </div>

            <div className="filter-group">
              <h3>Price</h3>
              <div className="price-inputs">
                <input
                  className="input"
                  type="number"
                  min="0"
                  placeholder="Min"
                  value={minPrice}
                  onChange={(event) => {
                    setMinPrice(event.target.value)
                    resetPage()
                  }}
                />
                <span>–</span>
                <input
                  className="input"
                  type="number"
                  min="0"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={(event) => {
                    setMaxPrice(event.target.value)
                    resetPage()
                  }}
                />
              </div>
            </div>

            <div className="filter-group">
              <h3>Availability</h3>
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={inStock}
                  onChange={(event) => {
                    setInStock(event.target.checked)
                    resetPage()
                  }}
                />
                In stock only
              </label>
            </div>

            <div className="filter-group filter-note">
              <h3>Need a hand?</h3>
              <p className="muted">
                {store.phoneNumber || store.businessEmail || 'Contact the shop'} — we
                can help you choose.
              </p>
              <Link href="/contact" className="text-link">
                Contact the shop →
              </Link>
            </div>
          </aside>

          <div>
            <div className="listing-toolbar">
              <div className="listing-search">
                <label className="sr-only" htmlFor="listing-search">
                  Search products
                </label>
                <input
                  id="listing-search"
                  className="input"
                  value={query}
                  placeholder="Search products"
                  onChange={(event) => {
                    setQuery(event.target.value)
                    resetPage()
                  }}
                />
              </div>
              <label className="sort-control">
                <span>Sort</span>
                <select
                  className="select"
                  value={sort}
                  onChange={(event) => {
                    setSort(event.target.value as Sort)
                    resetPage()
                  }}
                >
                  <option value="newest">Newest</option>
                  <option value="rating">Top rated</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                  <option value="name">Name</option>
                </select>
              </label>
            </div>

            {activeFilters.length ? (
              <div className="active-filters">
                {activeFilters.map((filter) => (
                  <span className="chip chip-active" key={filter}>
                    {filter}
                  </span>
                ))}
                <button type="button" className="button-ghost" onClick={clearFilters}>
                  Clear all
                </button>
              </div>
            ) : null}

            {visible.length ? (
              <>
                <div className="product-grid product-grid-listing">
                  {visible.map((product) => (
                    <ProductCard key={product.uuid} product={product} />
                  ))}
                </div>
                {pageCount > 1 ? (
                  <nav className="pagination" aria-label="Product pages">
                    <button
                      type="button"
                      className="pagination-button"
                      disabled={currentPage === 1}
                      onClick={() => setPage((value) => Math.max(1, value - 1))}
                    >
                      ←
                    </button>
                    {Array.from({ length: pageCount }).map((_, index) => (
                      <button
                        type="button"
                        key={index}
                        className={`pagination-button ${currentPage === index + 1 ? 'is-current' : ''}`}
                        onClick={() => setPage(index + 1)}
                      >
                        {index + 1}
                      </button>
                    ))}
                    <button
                      type="button"
                      className="pagination-button"
                      disabled={currentPage === pageCount}
                      onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
                    >
                      →
                    </button>
                  </nav>
                ) : null}
              </>
            ) : (
              <div className="empty-state">
                <h2>No products match that</h2>
                <p className="muted">Try another search or clear the filters.</p>
                <button type="button" className="button" onClick={clearFilters}>
                  Clear filters
                </button>
              </div>
            )}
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
