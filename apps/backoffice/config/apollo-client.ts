import {
  ApolloClient,
  ApolloLink,
  FetchResult,
  from,
  gql,
  InMemoryCache,
  Observable
} from '@apollo/client'
import { onError } from '@apollo/client/link/error'
import { createUploadLink } from 'apollo-upload-client'

// store
import store from '@/redux/store'
import { SETTOKENS } from '@/redux/auth/auth.reducer'
store.subscribe(listener)

//REFRESH AND ACCESSTOKEN LISTENER
function listener(): { accessToken: string; refreshToken: string } {
  let accessToken = store.getState().auth.accessToken
  let refreshToken = store.getState().auth.refreshToken

  return { accessToken, refreshToken }
}
const refreshToken = () => {
  return listener().refreshToken
}

const getToken = () => {
  return listener().accessToken
}

const authLink = new ApolloLink((operation, forward) => {
  if (
    operation.operationName === 'CREATE_USER' ||
    operation.operationName === 'LOGIN' ||
    operation.operationName === 'REFRESHTOKEN'
  ) {
  } else {
    const oldHeaders = operation.getContext().headers
    operation.setContext({
      headers: {
        ...oldHeaders,
        authorization: `JWT ${getToken()}`
      }
    })
  }

  return forward(operation)
})

/**
 * These are all apollo URIs needed.
 */
const publicUploadLink = createUploadLink({
  uri: process.env.NEXT_PUBLIC_API_URL,
  credentials: 'include'
})
// Relative on purpose: the backoffice is served on each store's own host,
// and the API picks the store from that host. Not configurable for that reason.
const businessUploadLink = createUploadLink({
  uri: '/graphql/',
  credentials: 'include'
})

/**
 * Check the clientName from the operation context to determine which endpoint to use.
 */
const uploadLink = ApolloLink.split(
  (operation) => operation.getContext().clientName === 'public',
  publicUploadLink,
  businessUploadLink
)

const errorLink = onError(
  ({ graphQLErrors, networkError, operation, forward }) => {
    if (graphQLErrors) {
      for (let err of graphQLErrors) {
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
          const observable = new Observable<FetchResult<Record<string, any>>>(
            (observer) => {
              ;(async () => {
                try {
                  const accessToken = await getnewToken()

                  if (!accessToken) {
                    location.href = process.env.NEXT_PUBLIC_AUTH_URL + '/login'
                  }

                  // Retry the failed request
                  const subscriber = {
                    next: observer.next.bind(observer),
                    error: observer.error.bind(observer),
                    complete: observer.complete.bind(observer)
                  }

                  const oldHeaders = operation.getContext().headers
                  operation.setContext({
                    headers: {
                      ...oldHeaders,
                      authorization: `JWT ${accessToken}`
                    }
                  })

                  forward(operation).subscribe(subscriber)
                } catch (err) {
                  observer.error(err)
                }
              })()
            }
          )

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
  link: from([authLink, errorLink, uploadLink])
})

export default client

const getnewToken = async (): Promise<string | null> => {
  const { data, errors } = await client.mutate({
    mutation: REFRESHTOKEN,
    variables: {
      refreshToken: refreshToken()
    }
  })

  if (data.refreshToken) {
    store.dispatch(
      SETTOKENS({
        accessToken: data.refreshToken.token,
        refreshToken: data.refreshToken.refreshToken
      })
    )

    localStorage.setItem('store:refreshToken', data.refreshToken.refreshToken)
    return data.refreshToken.token
  }
  if (errors) {
    console.log(errors)
    return null
  }
  return null
}

const REFRESHTOKEN = gql`
  mutation REFRESHTOKEN($refreshToken: String!) {
    refreshToken(refreshToken: $refreshToken) {
      token
      payload
      refreshToken
      refreshExpiresIn
    }
  }
`
