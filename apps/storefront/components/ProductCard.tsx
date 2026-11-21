/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { useState } from 'react'
import { useCart } from '@/lib/cart'
import { money, safeUrl } from '@/lib/format'
import { useStore } from '@/lib/store'
import type { Product } from '@/lib/types'

export default function ProductCard({ product }: { product: Product }) {
  const store = useStore()
  const cart = useCart()
  const [adding, setAdding] = useState(false)
  const currency = store?.storeCurrency || 'NGN'
  const image = safeUrl(product.media?.[0]?.imagekitUrl)
  const outOfStock = Number(product.qtyOnHand ?? 0) < 1

  const add = async () => {
    setAdding(true)
    await cart.add(product)
    setAdding(false)
  }

  return (
    <article className="product-card">
      <Link href={`/products/${product.slug}`} className="product-media">
        {image ? (
          <img src={image} alt={product.name} loading="lazy" />
        ) : (
          <span className="product-placeholder">{product.name.slice(0, 1)}</span>
        )}
        {outOfStock ? <span className="badge badge-muted">Sold out</span> : null}
      </Link>

      <div className="product-body">
        {product.category?.name ? (
          <p className="eyebrow">{product.category.name}</p>
        ) : null}
        <Link href={`/products/${product.slug}`} className="product-name">
          {product.name}
        </Link>
        <p className="product-price">
          {money(product.price, currency)}
          {product.rating ? (
            <span className="product-rating">★ {product.rating.toFixed(1)}</span>
          ) : null}
        </p>
        <button
          type="button"
          className="button button-small"
          onClick={add}
          disabled={adding || outOfStock}
        >
          {outOfStock ? 'Sold out' : adding ? 'Adding…' : 'Add to cart'}
        </button>
      </div>
    </article>
  )
}
