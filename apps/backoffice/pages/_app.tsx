import { AppProps } from 'next/app'

// antd v6: zero-runtime mode uses the prebuilt static stylesheet (SSR-friendly,
// like antd v4's antd.css) instead of runtime CSS-in-JS injection.
import 'antd/dist/reset.css'
import 'antd/dist/antd.css'
import '../styles/globals.scss'
import '../styles/style.scss'

import { ConfigProvider } from 'antd'
import AuthComponent from '@/components/Auth'
import { Provider } from 'react-redux'
import store from '@/redux/store'
import { ApolloProvider } from '@apollo/client'
import client from '@/config/apollo-client'

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ConfigProvider theme={{ zeroRuntime: true }}>
      <ApolloProvider client={client}>
        <Provider store={store}>
          <AuthComponent unauthenticatedPaths={['/auth/[token]']}>
            <Component {...pageProps} />
          </AuthComponent>
        </Provider>
      </ApolloProvider>
    </ConfigProvider>
  )
}

export default MyApp
