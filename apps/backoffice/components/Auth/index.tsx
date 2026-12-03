import { useRouter } from 'next/router'
import React, { ReactNode, useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { SETUSER } from '@/redux/auth/auth.reducer'
import BusinessData from './BusinessData'

interface AuthComponentProps {
  unauthenticatedPaths: string[]
  children: ReactNode
}

const AuthComponent = ({
  unauthenticatedPaths,
  children
}: AuthComponentProps) => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const user = useAppSelector((state) => state.auth.userDetails)

  //  If route is present the list, it doesn't require auth
  const requireAuth = !(unauthenticatedPaths.indexOf(router.pathname) >= 0)

  useEffect(() => {
    if (!requireAuth) return

    const rawUser = localStorage.getItem('store:user')
    if (!rawUser) {
      // The API session is an HttpOnly cookie; without the local profile we
      // cannot know which store UI to render, so go back to onboarding.
      window.location.href =
        (process.env.NEXT_PUBLIC_AUTH_URL as string) + '/login'
      return
    }

    try {
      dispatch(SETUSER({ userDetails: JSON.parse(rawUser) }))
    } catch {
      localStorage.removeItem('store:user')
      window.location.href =
        (process.env.NEXT_PUBLIC_AUTH_URL as string) + '/login'
    }
  }, [dispatch, requireAuth])

  if (!requireAuth) return <>{children}</>
  return user ? <BusinessData>{children}</BusinessData> : null
}

export default AuthComponent
