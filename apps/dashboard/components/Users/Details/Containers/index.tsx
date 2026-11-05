import Message from '@/components/Common/Message'
import { useGetuserQuery } from '@/graphql/generated/schema'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { defaultUserValues } from '@/redux/users/users.reducer'
import React, { useEffect } from 'react'
import UserDetails from '../User/UserDetails'

const UserContainer = () => {
  const dispatch = useAppDispatch()
  /**
   * Fetch user data
   * To be replaced with a user specific query <getUserById>
   */

  const { loading } = useGetuserQuery({
    context: { clientName: 'public' },

    onError: (error) => {
      Message.error(error.message)
    },
    onCompleted: ({ myUserInfo }) => {
      if (myUserInfo) {
        dispatch(
          defaultUserValues({
            firstName: myUserInfo.firstName || '',
            lastName: myUserInfo.lastName || '',
            email: myUserInfo.email || '',
            phoneNumber: myUserInfo.phoneNumber || '',
            id: myUserInfo.id,
            language: myUserInfo.language || '',
            timezone: myUserInfo.timezone || '',
            city:
              (myUserInfo.addressSet &&
                myUserInfo.addressSet.length !== 0 &&
                myUserInfo.addressSet[0].city) ||
              '',
            country:
              (myUserInfo.addressSet &&
                myUserInfo.addressSet.length !== 0 &&
                myUserInfo.addressSet[0].country?.name) ||
              '',
            street:
              (myUserInfo.addressSet &&
                myUserInfo.addressSet.length !== 0 &&
                myUserInfo.addressSet[0].streetAddress) ||
              '',
            state:
              (myUserInfo.addressSet &&
                myUserInfo.addressSet.length !== 0 &&
                myUserInfo.addressSet[0].state) ||
              '',
            addressId:
              (myUserInfo.addressSet &&
                myUserInfo.addressSet.length !== 0 &&
                myUserInfo.addressSet[0].id) ||
              '',
            uuid: myUserInfo?.uuid,
            addressUUID:
              (myUserInfo.addressSet &&
                myUserInfo.addressSet.length !== 0 &&
                myUserInfo.addressSet[0].uuid) ||
              ''
          })
        )
      }
    }
  })
  useEffect(() => {
    if (loading) {
      Message.loading('Fetching user', 'getSpecificUserLoader')
    } else {
      Message.destroy('getSpecificUserLoader')
    }
  }, [loading])
  //  Set user data
  const { firstName, lastName, email } = useAppSelector(
    (state) => state.users.user
  )
  return (
    <UserDetails
      email={email || ''}
      firstName={firstName || ''}
      lastName={lastName || ''}
    />
  )
}

export default UserContainer
