import {
  ApolloClient,
  FetchResult,
  from,
  gql,
  HttpLink,
  InMemoryCache,
  Observable
} from '@apollo/client'
import { onError } from '@apollo/client/link/error'

/**
 * Browser GraphQL client.
 *
 * The API session is a host-only HttpOnly cookie, so every request includes
 * credentials and no token is ever read from JavaScript. The relative URL is
 * required: the shop is served on each store's own host and django-tenants
 * chooses the schema from that host.
 */
const httpLink = new HttpLink({
  uri: '/graphql/',
  credentials: 'include'
})

const REFRESH = gql`
  mutation RefreshSession {
    refreshToken {
      payload
      refreshExpiresIn
    }
  }
`

// Refresh tokens rotate on every use, so concurrent expired requests must
// share one refresh. Without this, the loser of the race gets a revoked token
// and the user is signed out.
let refreshInFlight: Promise<boolean> | null = null

const refreshSession = (): Promise<boolean> => {
  if (!refreshInFlight) {
    refreshInFlight = client
      .mutate({ mutation: REFRESH })
      .then(({ data, errors }) => !errors?.length && Boolean(data?.refreshToken))
      .catch(() => false)
      .finally(() => {
        refreshInFlight = null
      })
  }
  return refreshInFlight
}

const AUTH_ERRORS = new Set([
  'You do not have permission to perform this action',
  'Signature has expired',
  'Use the new token'
])

const errorLink = onError(({ graphQLErrors, networkError, operation, forward }) => {
  if (networkError) {
    // Let the page show its own empty/error state; logging every failed
    // request to the console would drown out real errors in development.
    return
  }

  const error = graphQLErrors?.[0]
  if (!error || !AUTH_ERRORS.has(error.message)) return

  if (
    operation.operationName === 'Login' ||
    operation.operationName === 'Register' ||
    operation.operationName === 'RefreshSession'
  ) {
    return
  }

  if (operation.getContext().authRetried) {
    return
  }
  operation.setContext({ authRetried: true })

  return new Observable<FetchResult>((observer) => {
    void (async () => {
      try {
        const refreshed = await refreshSession()
        if (!refreshed) {
          observer.error(new Error('Your session has expired. Please sign in again.'))
          return
        }

        // Apollo replays the operation without an Authorization header, so the
        // browser attaches the refreshed cookies automatically.
        forward(operation).subscribe(observer)
      } catch (refreshError) {
        observer.error(refreshError)
      }
    })()
  })
})

const client = new ApolloClient({
  link: from([errorLink, httpLink]),
  cache: new InMemoryCache()
})

export default client
