import { AppProps } from 'next/app'

import 'antd/dist/antd.css'
import '../styles/globals.scss'
import '../styles/style.scss'

import AuthComponent from '@/components/Auth'
import { Provider } from 'react-redux'
import store from '@/redux/store'
import { ApolloProvider } from '@apollo/client'
import client from '@/config/apollo-client'

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ApolloProvider client={client}>
      <Provider store={store}>
        <AuthComponent unauthenticatedPaths={['/auth/[token]']}>
          <Component {...pageProps} />
        </AuthComponent>
      </Provider>
    </ApolloProvider>
  )
}

export default MyApp
