import "antd/dist/reset.css";
import "../styles/globals.scss";
import "../styles/style.scss";
import store from "../redux/store";
import { Provider } from "react-redux";
import { ApolloProvider } from "@apollo/client";
import client from "../config/apollo-client";
import { AppProps } from "next/app";

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ApolloProvider client={client}>
      <Provider store={store}>
        <Component {...pageProps} />
      </Provider>
    </ApolloProvider>
  );
}

export default MyApp;
