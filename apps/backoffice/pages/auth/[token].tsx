import Message from '@/components/Common/Message'
import {
  useGetmeLazyQuery,
  useRefreshtokenMutation
} from '@/graphql/generated/schema'
import { useAppDispatch } from '@/redux/hooks/hooks'
import { useEffect, useRef, useState } from 'react'
import { SETUSER, SETTOKENS } from '@/redux/auth/auth.reducer'
import { useRouter } from 'next/router'

const Auth = () => {
  //  Shared loading state for the two operations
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
  const [refreshToken] = useRefreshtokenMutation({
    onError: () => {
      setLoading(false)

      window.location.href = process.env.NEXT_PUBLIC_AUTH_URL + '/login'
    },
    onCompleted: (data) => {
      if (data.refreshToken) {
        dispatch(
          SETTOKENS({
            accessToken: data.refreshToken.token,
            refreshToken: data.refreshToken.refreshToken
          })
        )
        localStorage.setItem(
          'store:refreshToken',
          data.refreshToken.refreshToken
        )
        getMe()
      } else {
        window.location.href = process.env.NEXT_PUBLIC_AUTH_URL + '/login'
      }
    }
  })

  useEffect(() => {
    if (!ref.current) {
      if (window.location.href.split('/auth/')[1]) {
        const sessionToken = window.location.href.split('/auth/')[1]
        refreshToken({ variables: { input: sessionToken } })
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
      Message.loading('Login you in. Just a sec!', 'authenticationLoader')
    } else {
      Message.destroy('authenticationLoader')
    }
  }, [loading])

  return <> </>
}

export default Auth
