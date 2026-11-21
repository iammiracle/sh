import type { IncomingMessage } from 'http'
import type { GetServerSidePropsContext } from 'next'
import {
  StoreCatalogDocument,
  StoreCatalogQuery,
  StoreCoreDocument,
  StoreCoreQuery
} from '@/graphql/shbackend/gen/schema'
import { createServerClient, getRequestHost } from '@/graphql/shbackend/serverClient'
import type { Category, Product, ShippingOption, StoreInfo } from './types'

async function queryStore<T>(
  req: IncomingMessage,
  document: typeof StoreCoreDocument | typeof StoreCatalogDocument
): Promise<T | null> {
  try {
    const client = createServerClient(getRequestHost(req))
    const { data, errors } = await client.query({
      query: document,
      fetchPolicy: 'no-cache'
    })
    if (errors?.length || !data) return null
    return data as T
  } catch {
    return null
  }
}

export interface CoreProps {
  store: StoreInfo
  categories: Category[]
  shipping: ShippingOption[]
}

export interface CatalogProps extends CoreProps {
  products: Product[]
  collections: NonNullable<StoreCatalogQuery['allCollection']>
}

export async function loadCore(req: IncomingMessage): Promise<CoreProps | null> {
  const data = await queryStore<StoreCoreQuery>(req, StoreCoreDocument)
  if (!data?.getStoreInfo) return null
  return {
    store: data.getStoreInfo,
    categories: (data.allCategories || []).filter(Boolean) as Category[],
    shipping: (data.allShipping || []).filter(Boolean) as ShippingOption[]
  }
}

export async function loadCatalog(req: IncomingMessage): Promise<CatalogProps | null> {
  const data = await queryStore<StoreCatalogQuery>(req, StoreCatalogDocument)
  if (!data?.getStoreInfo) return null
  return {
    store: data.getStoreInfo,
    categories: (data.allCategories || []).filter(Boolean) as Category[],
    shipping: (data.allShipping || []).filter(Boolean) as ShippingOption[],
    products: (data.allProducts || []).filter(Boolean) as Product[],
    collections: data.allCollection || []
  }
}

export function coreProps(
  context: GetServerSidePropsContext
): Promise<CoreProps | null> {
  return loadCore(context.req)
}

export function catalogProps(
  context: GetServerSidePropsContext
): Promise<CatalogProps | null> {
  return loadCatalog(context.req)
}
