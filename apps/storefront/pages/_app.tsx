import { ApolloProvider } from '@apollo/client'
import type { AppProps } from 'next/app'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Layout from '@/components/Layout'
import client from '@/lib/apollo'
import { CartProvider } from '@/lib/cart'
import { StoreProvider } from '@/lib/store'
import '@/styles/globals.css'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ApolloProvider client={client}>
      <StoreProvider
        store={pageProps.store || null}
        categories={pageProps.categories || []}
        shipping={pageProps.shipping || []}
      >
        <CartProvider>
          <Layout>
            <Component {...pageProps} />
          </Layout>
          <ToastContainer position="bottom-right" autoClose={2600} />
        </CartProvider>
      </StoreProvider>
    </ApolloProvider>
  )
}
