import type { CartLine, Product } from './types'

export const STORAGE_KEY = 'sh_cart_v1'

export interface StoredCart {
  orderUuid?: string
  orderNumber?: string
  shippingUuid?: string
  shippingPrice?: number
  orderTotal?: number
  lines?: CartLine[]
}

export function readStoredCart(): StoredCart | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as StoredCart) : null
  } catch {
    localStorage.removeItem(STORAGE_KEY)
    return null
  }
}

export function writeStoredCart(state: StoredCart): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export const lineFromServer = (
  line: {
    uuid: string
    quantity: number
    priceSubtotal: unknown
    product?: {
      uuid: unknown
      name?: string
      slug?: string
      price?: number | null
      qtyOnHand?: number | null
      media?: Array<{ imagekitUrl: string }> | null
    } | null
  },
  fallback?: Product
): CartLine => ({
  id: line.uuid,
  productUuid: String(line.product?.uuid || fallback?.uuid || ''),
  slug: line.product?.slug || fallback?.slug || '',
  name: line.product?.name || fallback?.name || 'Item',
  price: Number(line.product?.price ?? fallback?.price ?? 0),
  quantity: line.quantity,
  subtotal: Number(line.priceSubtotal ?? 0),
  image: line.product?.media?.[0]?.imagekitUrl || fallback?.media?.[0]?.imagekitUrl,
  maxQuantity: line.product?.qtyOnHand ?? fallback?.qtyOnHand ?? undefined
})

export const firstError = (
  errors: Array<{ messages?: string | null } | null> | null | undefined
): string | null => {
  for (const error of errors || []) {
    if (error?.messages) return error.messages
  }
  return null
}
