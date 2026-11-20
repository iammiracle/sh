import {
  ApolloClient,
  FetchResult,
  from,
  gql,
  HttpLink,
  InMemoryCache,
  Observable,
} from "@apollo/client";
import { onError } from "@apollo/client/link/error";

/**
 * Apollo client for the onboarding app.
 *
 * Tokens are HttpOnly cookies set by the API. JavaScript never reads or
 * persists them; every request sends the cookies because credentials are
 * included. A cookie-authenticated mutation is protected by the API's Origin
 * check.
 */
const httpLink = new HttpLink({
  uri: process.env.NEXT_PUBLIC_API_URL,
  credentials: "include",
});

const errorLink = onError(
  ({ graphQLErrors, networkError, operation, forward }) => {
    if (graphQLErrors) {
      for (const err of graphQLErrors) {
        if (
          err.message === "You do not have permission to perform this action" ||
          err.message === "Signature has expired" ||
          err.message === "Use the new token"
        ) {
          if (
            operation.operationName === "CREATE_USER" ||
            operation.operationName === "LOGIN" ||
            operation.operationName === "REFRESHTOKEN"
          ) {
            return;
          }

          const observable = new Observable<FetchResult>((observer) => {
            (async () => {
              try {
                const renewed = await getnewToken();
                if (!renewed) {
                  location.href = "/login";
                  return;
                }

                const subscriber = {
                  next: observer.next.bind(observer),
                  error: observer.error.bind(observer),
                  complete: observer.complete.bind(observer),
                };
                forward(operation).subscribe(subscriber);
              } catch (error) {
                observer.error(error);
              }
            })();
          });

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
  link: from([errorLink, httpLink]),
});

const getnewToken = async (): Promise<boolean> => {
  const { data, errors } = await client.mutate({
    mutation: REFRESHTOKEN,
  });
  return Boolean(data?.refreshToken) && !errors;
};

const REFRESHTOKEN = gql`
  mutation REFRESHTOKEN {
    refreshToken {
      payload
      refreshExpiresIn
    }
  }
`;

export default client;
