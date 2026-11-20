import {
  ApolloClient,
  FetchResult,
  from,
  gql,
  InMemoryCache,
  Observable
} from '@apollo/client'
import { onError } from '@apollo/client/link/error'
import { createUploadLink } from 'apollo-upload-client'

// Relative on purpose: the backoffice is served on each store's own host and
// the API picks the store from that host. Account tables are shared in the
// public schema, which is also on the tenant search_path.
const uploadLink = createUploadLink({
  uri: '/graphql/',
  credentials: 'include'
})

const errorLink = onError(
  ({ graphQLErrors, networkError, operation, forward }) => {
    if (graphQLErrors) {
      for (const err of graphQLErrors) {
        /**
         * Runs when there is no accessToken or it has expired.
         *
         */

        if (
          err.message === 'You do not have permission to perform this action' ||
          err.message === 'Signature has expired' ||
          err.message ===
            "'AnonymousUser' object has no attribute 'user_type'" ||
          err.message === 'Use the new token'
        ) {
          if (
            operation.operationName === 'CREATE_USER' ||
            operation.operationName === 'LOGIN' ||
            operation.operationName === 'REFRESHTOKEN'
          ) {
            return
          }
          const observable = new Observable<FetchResult>((observer) => {
            ;(async () => {
              try {
                const renewed = await getnewToken()

                if (!renewed) {
                  location.href = process.env.NEXT_PUBLIC_AUTH_URL + '/login'
                  return
                }

                // Retry the failed request; the refreshed HttpOnly cookies
                // are sent automatically.
                const subscriber = {
                  next: observer.next.bind(observer),
                  error: observer.error.bind(observer),
                  complete: observer.complete.bind(observer)
                }

                forward(operation).subscribe(subscriber)
              } catch (err) {
                observer.error(err)
              }
            })()
          })

          return observable
        }
        /**
         * Handle invalid or expird refreshToken
         */

        if (
          err.message === 'Invalid refresh token' ||
          err.message === 'Refresh token is expired'
        ) {
          location.href = process.env.NEXT_PUBLIC_AUTH_URL + '/login'
        }
      }
    }

    if (networkError) {
      console.log('NETWORK ERROR: ', networkError.message)
    }
  }
)

const client = new ApolloClient({
  cache: new InMemoryCache(),
  link: from([errorLink, uploadLink])
})

export default client

const getnewToken = async (): Promise<boolean> => {
  const { data, errors } = await client.mutate({ mutation: REFRESHTOKEN })
  return Boolean(data?.refreshToken) && !errors
}

const REFRESHTOKEN = gql`
  mutation REFRESHTOKEN {
    refreshToken {
      payload
      refreshExpiresIn
    }
  }
`
