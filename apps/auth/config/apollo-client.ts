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
 * Apollo client for the SellHustle API (NEXT_PUBLIC_API_URL).
 */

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
 * Attach the JWT to every request except sign-up and login.
 */
const authLink = new ApolloLink((operation, forward) => {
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

const httpLink = new HttpLink({
  uri: process.env.NEXT_PUBLIC_API_URL,
  credentials: "include",
});

const errorLink = onError(
  ({ graphQLErrors, networkError, operation, forward }) => {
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
