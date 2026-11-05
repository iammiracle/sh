import {
  ApolloClient,
  ApolloLink,
  FetchResult,
  from,
  gql,
  HttpLink,
  InMemoryCache,
  Observable,
} from "@apollo/client";
import { onError } from "@apollo/client/link/error";

/**
 * This apollo configuration is being used by two apis
 *
 * 1. Sellhustle backend graphql api
 * 2. Wordpress wpgraphql api
 *
 *
 * To differentiate the two endpoints, a graphql clientName is added to apollo context. For wpgraphql, it is wp.
 *
 */

/**
 * LIST OF APOLLO CONTEXT CLIENTNAMES
 *
 */

export const WPGRAPHQL = "wp";

//REFRESH AND ACCESSTOKEN LISTENER FOR SHBACKEND AUTH
// store
import store from "@/redux/store";
import { LOGIN } from "@/redux/auth/auth.reducer";

store.subscribe(listener);

function listener(): { accessToken: string; refreshToken: string } {
  let accessToken = store.getState().auth.accessToken;
  let refreshToken = store.getState().auth.refreshToken;

  return { accessToken, refreshToken };
}
const refreshToken = () => {
  return listener().refreshToken;
};

const getToken = () => {
  return listener().accessToken;
};

/**
 * Separate auth for the two apis using the context's clientName
 */
const authLink = new ApolloLink((operation, forward) => {
  /**
   * Set headers for wp
   */
  if (operation.getContext().clientName === WPGRAPHQL) {
    return forward(operation);
  }

  /**
   * Set headers for shBackend
   */
  if (
    operation.operationName === "CREATE_USER" ||
    operation.operationName === "LOGIN"
  ) {
  } else {
    const oldHeaders = operation.getContext().headers;
    operation.setContext({
      headers: {
        ...oldHeaders,
        authorization: `JWT ${getToken()}`,
      },
    });
  }
  return forward(operation);
});

/**
 * Create httpLinks for the two apis
 */

const shBackendLink = new HttpLink({
  uri: process.env.NEXT_PUBLIC_API_URL,
  credentials: "include",
});

const wpLink = new HttpLink({
  uri: process.env.NEXT_PUBLIC_WP_URI,
  // credentials: "include",
});

/**
 * Check the clientName from the operation context to determine which endpoint to use.
 */
const httpLink = ApolloLink.split(
  (operation) => operation.getContext().clientName === WPGRAPHQL,
  wpLink,
  shBackendLink
);

const errorLink = onError(
  ({ graphQLErrors, networkError, operation, forward }) => {
    /**
     * Handle errors for wpgraphql
     */
    if (operation.getContext().clientName === "wp") {
      if (graphQLErrors) {
        console.log(graphQLErrors);
      }
      return;
    }

    /**
     *  Handle errors for shBackend
     */
    if (graphQLErrors) {
      for (let err of graphQLErrors) {
        /**
         * Runs when there is no accessToken or it has expired.
         *
         */
        if (
          err.message === "You do not have permission to perform this action" ||
          err.message === "Signature has expired"
        ) {
          const observable = new Observable<FetchResult<Record<string, any>>>(
            (observer) => {
              (async () => {
                try {
                  const accessToken = await getnewToken();

                  if (!accessToken) {
                    location.href = "/login";
                  }

                  // Retry the failed request
                  const subscriber = {
                    next: observer.next.bind(observer),
                    error: observer.error.bind(observer),
                    complete: observer.complete.bind(observer),
                  };

                  const oldHeaders = operation.getContext().headers;
                  operation.setContext({
                    headers: {
                      ...oldHeaders,
                      authorization: `JWT ${accessToken}`,
                    },
                  });

                  forward(operation).subscribe(subscriber);
                } catch (err) {
                  observer.error(err);
                }
              })();
            }
          );

          return observable;
        }
        if (err.message === "Invalid refresh token") {
          location.href = "/login";
        }
      }
    }

    if (networkError) {
      console.log("NETWORK ERROR: ", networkError.message);
    }
  }
);

const client = new ApolloClient({
  cache: new InMemoryCache(),
  link: from([authLink, errorLink, httpLink]),
});

const getnewToken = async (): Promise<string | null> => {
  const { data, errors } = await client.mutate({
    mutation: REFRESHTOKEN,
    variables: {
      refreshToken: refreshToken(),
    },
  });

  if (data.refreshToken) {
    store.dispatch(
      LOGIN({
        accessToken: data.refreshToken.token,
        refreshToken: data.refreshToken.refreshToken,
      })
    );

    localStorage.setItem("refreshToken", data.refreshToken.refreshToken);
    return data.refreshToken.token;
  }
  if (errors) {
    return null;
  }
  return null;
};

const REFRESHTOKEN = gql`
  mutation REFRESHTOKEN($refreshToken: String!) {
    refreshToken(refreshToken: $refreshToken) {
      token
      payload
      refreshToken
      refreshExpiresIn
    }
  }
`;

export default client;
