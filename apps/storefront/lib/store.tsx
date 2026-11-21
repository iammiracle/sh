import { createContext, ReactNode, useContext } from 'react'
import type { Category, ShippingOption, StoreInfo } from './types'

interface StoreContextValue {
  store: StoreInfo | null
  categories: Category[]
  shipping: ShippingOption[]
}

const StoreContext = createContext<StoreContextValue>({
  store: null,
  categories: [],
  shipping: []
})

export function StoreProvider({
  store,
  categories = [],
  shipping = [],
  children
}: {
  store: StoreInfo | null
  categories?: Category[]
  shipping?: ShippingOption[]
  children: ReactNode
}) {
  return (
    <StoreContext.Provider value={{ store, categories, shipping }}>
      {children}
    </StoreContext.Provider>
  )
}

export function useStore(): StoreInfo | null {
  return useContext(StoreContext).store
}

export function useCategories(): Category[] {
  return useContext(StoreContext).categories
}

export function useShipping(): ShippingOption[] {
  return useContext(StoreContext).shipping
}
