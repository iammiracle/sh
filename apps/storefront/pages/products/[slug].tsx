/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { useRouter } from 'next/router'
import type { GetServerSideProps } from 'next'
import { useState } from 'react'
import { StoreHead } from '@/components/Layout'
import ProductCard from '@/components/ProductCard'
import { useCart } from '@/lib/cart'
import { money, safeUrl } from '@/lib/format'
import { catalogProps, CatalogProps } from '@/lib/server'
import type { Product } from '@/lib/types'

export default function ProductPage({
  store,
  product,
  products
}: CatalogProps & { product: Product }) {
  const cart = useCart()
  const router = useRouter()
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const [adding, setAdding] = useState(false)
  const currency = store.storeCurrency || 'NGN'
  const images = (product.media || []).map((image) => ({ ...image, imagekitUrl: safeUrl(image.imagekitUrl) }))
  const stock = Number(product.qtyOnHand ?? 0)
  const outOfStock = stock < 1
  const related = products
    .filter(
      (item) =>
        item.uuid !== product.uuid &&
        item.category?.uuid &&
        item.category.uuid === product.category?.uuid
    )
    .slice(0, 4)

  const add = async () => {
    setAdding(true)
    await cart.add(product, quantity)
    setAdding(false)
  }

  const buyNow = async () => {
    setAdding(true)
    await cart.add(product, quantity)
    cart.closeCart()
    setAdding(false)
    await router.push('/checkout')
  }

  return (
    <>
      <StoreHead
        title={product.seoTitle || product.name}
        description={product.seoDescription || product.description || undefined}
      />

      <section className="section">
        <div className="shell">
          <p className="muted" style={{ marginBottom: '1.4rem' }}>
            <Link href="/products">Shop</Link>
            {product.category ? (
              <>
                {' / '}
                <Link href={`/products?category=${encodeURIComponent(product.category.slug)}`}>
                  {product.category.name}
                </Link>
              </>
            ) : null}
          </p>

          <div className="product-detail">
            <div className="gallery">
              <div className="gallery-main">
                {images[activeImage]?.imagekitUrl ? (
                  <img src={images[activeImage].imagekitUrl} alt={product.name} />
                ) : (
                  <span className="gallery-placeholder">{product.name.slice(0, 1)}</span>
                )}
              </div>
              {images.length > 1 ? (
                <div className="gallery-thumbs">
                  {images.map((image, index) => (
                    <button
                      key={`${image.imagekitUrl}-${index}`}
                      type="button"
                      className={`gallery-thumb ${activeImage === index ? 'is-active' : ''}`}
                      aria-label={`View image ${index + 1}`}
                      onClick={() => setActiveImage(index)}
                    >
                      <img src={image.imagekitUrl} alt="" />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="product-info">
              {product.category?.name ? <p className="eyebrow">{product.category.name}</p> : null}
              <h1>{product.name}</h1>
              <p className="price-line">
                {money(product.price, currency)}
                {product.rating ? (
                  <span className="product-rating">★ {product.rating.toFixed(1)}</span>
                ) : null}
              </p>
              <p className="stock-line">
                {outOfStock
                  ? 'Currently sold out'
                  : stock <= 5
                    ? `Only ${stock} left in stock`
                    : 'In stock and ready to ship'}
              </p>

              <div className="quantity-row">
                <div className="stepper" aria-label="Quantity">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  >
                    −
                  </button>
                  <span>{quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((value) => Math.min(stock || 1, value + 1))}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className="button"
                  onClick={add}
                  disabled={adding || outOfStock}
                >
                  {outOfStock ? 'Sold out' : adding ? 'Adding…' : 'Add to cart'}
                </button>
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={buyNow}
                  disabled={adding || outOfStock}
                >
                  Buy now
                </button>
              </div>

              <ul className="product-assurances">
                <li>Secure checkout with Flutterwave</li>
                <li>Delivery options shown at checkout</li>
                <li>Questions? Talk to the shop directly</li>
              </ul>

              <div className="product-accordions">
                {product.description ? (
                  <details open>
                    <summary>Description</summary>
                    <p style={{ whiteSpace: 'pre-line' }}>{product.description}</p>
                  </details>
                ) : null}
                <details>
                  <summary>Delivery &amp; returns</summary>
                  <p>
                    Delivery is calculated at checkout. Contact the shop within 14
                    days if something is damaged, wrong or not as described.
                  </p>
                </details>
                {product.sku || product.category ? (
                  <details>
                    <summary>Details</summary>
                    <p>
                      {product.sku ? `SKU: ${product.sku}` : ''}
                      {product.sku && product.category ? ' · ' : ''}
                      {product.category ? `Category: ${product.category.name}` : ''}
                    </p>
                  </details>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length ? (
        <section className="section-tight">
          <div className="shell">
            <div className="section-head">
              <div>
                <p className="eyebrow">More to see</p>
                <h2>You may also like</h2>
              </div>
            </div>
            <div className="product-grid">
              {related.map((item) => (
                <ProductCard key={item.uuid} product={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const data = await catalogProps(context)
  if (!data) return { notFound: true }
  const slug = context.params?.slug
  const product = data.products.find((item) => item.slug === slug)
  if (!product) return { notFound: true }
  return { props: { ...data, product } }
}
