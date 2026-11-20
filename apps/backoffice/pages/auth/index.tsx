import Message from '@/components/Common/Message'
import {
  useExchangeauthcodeMutation,
  useGetmeLazyQuery
} from '@/graphql/generated/schema'
import { SETTOKENS, SETUSER } from '@/redux/auth/auth.reducer'
import { useAppDispatch } from '@/redux/hooks/hooks'
import { useRouter } from 'next/router'
import { useEffect, useRef, useState } from 'react'

const Auth = () => {
  const [loading, setLoading] = useState<boolean>(false)
  const ref = useRef(false)
  const router = useRouter()
  const dispatch = useAppDispatch()
  const [getMe] = useGetmeLazyQuery({
    onError: () => {
      location.href = (process.env.NEXT_PUBLIC_AUTH_URL as string) + '/login'
    },
    onCompleted: (data) => {
      setLoading(false)

      if (data.myUserInfo) {
        dispatch(
          SETUSER({
            userDetails: {
              email: data.myUserInfo?.email as string,
              firstName: data.myUserInfo?.firstName as string,
              lastName: data.myUserInfo?.lastName as string,
              id: data.myUserInfo?.id as string,
              phoneNumber: data.myUserInfo?.phoneNumber as string,
              uuid: data.myUserInfo.uuid as string
            }
          })
        )
        localStorage.setItem('store:user', JSON.stringify(data.myUserInfo))
        router.replace('/dashboard')
      }
    }
  })

  const [exchangeAuthCode] = useExchangeauthcodeMutation({
    onError: () => {
      setLoading(false)
      window.location.href = process.env.NEXT_PUBLIC_AUTH_URL + '/login'
    },
    onCompleted: (data) => {
      if (data.exchangeAuthCode) {
        dispatch(
          SETTOKENS({
            accessToken: data.exchangeAuthCode.token,
            refreshToken: data.exchangeAuthCode.refreshToken
          })
        )
        localStorage.setItem(
          'store:refreshToken',
          data.exchangeAuthCode.refreshToken
        )
        getMe()
      } else {
        window.location.href = process.env.NEXT_PUBLIC_AUTH_URL + '/login'
      }
    }
  })

  useEffect(() => {
    if (!ref.current) {
      // Fragment, not path: the code is never sent to nginx or a proxy.
      const code = window.location.hash.replace(/^#/, '')
      if (code) {
        // Scrub the single-use code from the browser address bar immediately
        window.history.replaceState({}, '', '/store/auth')
        exchangeAuthCode({ variables: { code } })
        setLoading(true)
      } else {
        window.location.href = process.env.NEXT_PUBLIC_AUTH_URL + '/login'
      }
    }
    return () => {
      ref.current = true
    }
  }, [])

  useEffect(() => {
    if (loading) {
      Message.loading('Logging you in. Just a sec!', 'authenticationLoader')
    } else {
      Message.destroy('authenticationLoader')
    }
  }, [loading])

  return <> </>
}

export default Auth
