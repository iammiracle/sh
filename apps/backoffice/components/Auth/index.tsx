import { useRouter } from 'next/router'
import React, { ReactNode, useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { SETTOKENS, SETUSER } from '@/redux/auth/auth.reducer'
import BusinessData from './BusinessData'

interface AuthComponentProps {
  unauthenticatedPaths: string[]
  children: ReactNode
}

const AuthComponent = ({
  unauthenticatedPaths,
  children
}: AuthComponentProps) => {
  const [error, setError] = useState(false)

  const router = useRouter()

  const refreshToken = useAppSelector((state) => state.auth.refreshToken)
  const dispatch = useAppDispatch()

  //  If route is present the list, it doesn't require auth
  const requireAuth: boolean = !(
    unauthenticatedPaths.indexOf(router.pathname) >= 0
  )

  //  Get tokens from localstorage
  const getUser = (): {
    refreshToken: string
    user: {
      email: string
      phoneNumber: string
      lastName: string
      firstName: string
      id: string
      uuid:string
    }
  } | null => {
    const refreshToken = localStorage.getItem('store:refreshToken')
    const user = localStorage.getItem('store:user')
    if (refreshToken as string) {
      return {
        refreshToken: refreshToken as string,
        user: JSON.parse(user as string)
      }
    }
    return null
  }

  useEffect(() => {
    if (requireAuth) {
      if (!refreshToken || refreshToken === '') {
        const getUserData = getUser()
        if (getUserData) {
          dispatch(
            SETTOKENS({
              accessToken: '',
              refreshToken: getUserData.refreshToken
            })
          )
          dispatch(
            SETUSER({
              userDetails: getUserData.user
            })
          )
        } else {
          setError(true)
        }
      }
    }

    if (requireAuth && error) {
      location.href = (process.env.NEXT_PUBLIC_AUTH_URL as string) + '/login'
    }
  }, [requireAuth, refreshToken, error])

  if (!requireAuth) {
    return <>{children}</>
  }

  if (requireAuth && refreshToken) {
    return (
      <>
        <BusinessData>{children}</BusinessData>
      </>
    )
  }

  return <></>
}

export default AuthComponent
