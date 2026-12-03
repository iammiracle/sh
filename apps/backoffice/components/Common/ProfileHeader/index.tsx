import { useGetmeLazyQuery } from '@/graphql/generated/schema'
import { handleLogout } from '@/hooks/common/logout'
import { SETUSER } from '@/redux/auth/auth.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import React, { useEffect } from 'react'
import ProfileHeader from './ProfileHeader'

const ProfileHeaderContainer = () => {
  //  HANDLE USERDATA
  const business = useAppSelector((state) => state.business)

  const user = useAppSelector((state) => state.auth.userDetails)
  const dispatch = useAppDispatch()
  const [getMe] = useGetmeLazyQuery({
    onCompleted: (data) => {
      if (data.myUserInfo) {
        dispatch(
          SETUSER({
            userDetails: {
              uuid: data.myUserInfo.uuid as string,
              email: data.myUserInfo?.email as string,
              firstName: data.myUserInfo?.firstName as string,
              lastName: data.myUserInfo?.lastName as string,
              id: data.myUserInfo?.id as string,
              phoneNumber: data.myUserInfo?.phoneNumber as string
            }
          })
        )
        localStorage.setItem('store:user', JSON.stringify(data.myUserInfo))
      }
    }
  })

  useEffect(() => {
    if (!user?.email) {
      getMe()
    }
  }, [user, getMe])

  return (
    <ProfileHeader
      businessName={business.business.businessName}
      logo={business.sitesettings.logo.url}
      logout={handleLogout}
      onChange={() => {}}
      email={user?.email || ''}
      firstName={user?.firstName || ''}
      lastName={user?.lastName || ''}
    />
  )
}

export default ProfileHeaderContainer
