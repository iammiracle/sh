import Message from '@/components/Common/Message'
import {
  useExchangeauthcodeMutation,
  useGetmeLazyQuery
} from '@/graphql/generated/schema'
import { SETUSER } from '@/redux/auth/auth.reducer'
import { useAppDispatch } from '@/redux/hooks/hooks'
import { useRouter } from 'next/router'
import { useEffect, useRef, useState } from 'react'

const Auth = () => {
  // A code in the fragment means the exchange flow is about to start, so the
  // loader is derived from the URL rather than set from inside the effect.
  const [loading, setLoading] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.location.hash.replace(/^#/, '').length > 0
  })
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
      // The API set HttpOnly cookies on this response. Never store tokens in
      // JavaScript; fetching the profile verifies the new session.
      if (data.exchangeAuthCode?.user) {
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
      } else {
        window.location.href = process.env.NEXT_PUBLIC_AUTH_URL + '/login'
      }
    }
    return () => {
      ref.current = true
    }
  }, [exchangeAuthCode])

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
