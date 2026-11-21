import type {
  StoreCatalogQuery,
  StoreCoreQuery
} from '@/graphql/shbackend/gen/schema'

export type StoreInfo = NonNullable<StoreCoreQuery['getStoreInfo']>

export type Product = NonNullable<StoreCatalogQuery['allProducts']>[number]

export type Category = NonNullable<StoreCoreQuery['allCategories']>[number]

export type ShippingOption = NonNullable<
  StoreCoreQuery['allShipping']
>[number]

export interface CartLine {
  /** UUID of the OrderLine, used for update/delete mutations. */
  id: string
  productUuid: string
  slug: string
  name: string
  price: number
  quantity: number
  subtotal: number
  image?: string | null
  maxQuantity?: number
}

export interface CartState {
  orderUuid: string
  orderNumber: string
  lines: CartLine[]
  shippingPrice: number
}

export interface CheckoutAddress {
  firstName: string
  lastName: string
  email: string
  phone: string
  street: string
  city: string
  state: string
  postalCode: string
  country: string
}
