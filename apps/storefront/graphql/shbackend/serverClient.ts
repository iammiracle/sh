/**
 * Server-side GraphQL access for getServerSideProps.
 *
 * Each store is a tenant chosen by hostname (django-tenants), so server-side
 * requests must tell the API which store the page is for. The page request
 * reaches Next.js through Django (or, later, an ingress) with the store's host
 * in X-Forwarded-Host; we pass it on to the API.
 *
 * A NEW client is created per request: a shared server-side Apollo cache would
 * serve one store's data on another store's pages.
 */
import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'
import type { IncomingMessage } from 'http'

/** The store host this page request is for (e.g. "baba-alaja.localhost:8000"). */
export const getRequestHost = (req: IncomingMessage): string => {
  const forwarded = req.headers['x-forwarded-host']
  return (Array.isArray(forwarded) ? forwarded[0] : forwarded) || req.headers.host || ''
}

export const createServerClient = (host: string) =>
  new ApolloClient({
    ssrMode: true,
    cache: new InMemoryCache(),
    link: new HttpLink({
      // Server-to-server address of the API, e.g. http://localhost:8000/graphql/
      // locally or http://api:8000/graphql/ inside a cluster. Not NEXT_PUBLIC_.
      uri:
        process.env.API_INTERNAL_URL || 'http://localhost:8000/graphql/',
      headers: { 'X-Forwarded-Host': host }
    })
  })
