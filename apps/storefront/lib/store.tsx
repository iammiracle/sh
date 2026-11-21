import { createContext, ReactNode, useContext } from 'react'
import type { StoreInfo } from './types'

const StoreContext = createContext<StoreInfo | null>(null)

export function StoreProvider({
  store,
  children
}: {
  store: StoreInfo | null
  children: ReactNode
}) {
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
}

export function useStore(): StoreInfo | null {
  return useContext(StoreContext)
}
