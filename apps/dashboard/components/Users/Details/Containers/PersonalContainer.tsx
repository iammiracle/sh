import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import React, { useEffect } from 'react'
import Personal from '../User/Personal/Personal'
import {
  useCreateaddressMutation,
  useUpdateuserMutation
} from '@/graphql/generated/schema'
import Message from '@/components/Common/Message'
import { handleUserModal } from '@/redux/users/users.reducer'

const PersonalContainer = () => {
  const { user, editUser } = useAppSelector((state) => state.users)

  const dispatch = useAppDispatch()
  /**
   * Create Address
   */

  const [, createAddressStatus] = useCreateaddressMutation({
    onError: (error) => {
      Message.error(error.message)
    },
    refetchQueries: ['GETUSER'],
    context: { clientName: 'public' }
  })
  /**
   * Update Address
   */

  // const [] = useUpdateaddressMutation({
  //   onError: (error) => {
  //     Message.error(error.message)
  //   },
  //   refetchQueries: ['GETUSER']
  // })

  /**
   * Update User
   */
  const [updateUser, updateUserStatus] = useUpdateuserMutation({
    onError: (error) => {
      Message.error(error.message)
    },
    onCompleted: (data) => {
      if (data.updateUser?.errors) {
        Message.error(data.updateUser.errors[0]?.messages as string)
      }
      if (data.updateUser?.ok) {
        dispatch(handleUserModal(false))
        Message.success('User updated successfully!')
      }
    },
    refetchQueries: ['GETUSER']
  })

  useEffect(() => {
    if (
      updateUserStatus.loading ||
      updateUserStatus.loading ||
      createAddressStatus.loading
    ) {
      Message.loading('Updating user', 'updateUserLoader')
    } else {
      Message.destroy('updateUserLoader')
    }
  }, [updateUserStatus.loading, updateUserStatus.loading, createAddressStatus])

  const handleCancel = () => {
    dispatch(handleUserModal(false))
  }
  const handleUpdate = async () => {
    // Addresses temporarily disabled
    // if (
    //   editUser.street &&
    //   editUser.street.length > 0 &&
    //   handleStreetValidation(editUser.street)
    // ) {
    //   Message.error('Invalid street address!')
    //   return
    // }

    // if (
    //   editUser.street ||
    //   editUser.city ||
    //   editUser.country ||
    //   editUser.state
    // ) {
    //  Check is user has an address
    //   if (user.addressId) {
    //     //  Update address
    //     const { data } = await updateAddress({
    //       variables: {
    //         uuid: user.addressUUID,
    //         AddressInput: {
    //           state: editUser.state,
    //           city: editUser.city,
    //           country: editUser.country,
    //           streetAddress: editUser.street
    //         }
    //       }
    //     })
    //     if (!data?.updateAddress?.ok) {
    //       return
    //     }
    //   } else {
    //     //  Create address
    //     const { data } = await createAddress({
    //       variables: {
    //         input: {
    //           state: editUser.state,
    //           city: editUser.city,
    //           country: editUser.country,
    //           streetAddress: editUser.street,
    //           postalCode: editUser.zip
    //           // customer: editUser.uuid
    //         }
    //       }
    //     })
    //     if (!data?.createAddress?.ok) {
    //       return
    //     }
    //   }
    // }
    await updateUser({
      variables: {
        user: {
          clientMutationId: editUser.id,
          email: editUser.email,
          firstName: editUser.firstName,
          lastName: editUser.lastName,
          phoneNumber: editUser.phoneNumber,
          language: editUser.language,
          timezone: editUser.timezone
        }
      }
    })
  }

  return (
    <Personal
      loading={
        Object.values(editUser).length === 0 ||
        updateUserStatus.loading ||
        updateUserStatus.loading ||
        createAddressStatus.loading
      }
      handleCancel={handleCancel}
      handleUpdate={handleUpdate}
      userData={{
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        country: user.country || '',
        displayName: user.lastName || '',

        email: user.email || '',
        phoneNumber: user.phoneNumber || '',
        timezone: user.timezone || '',
        language: user.language || '',
        state: user.state || '',
        street: user.street || '',
        city: user.city || ''
      }}
    />
  )
}

export default PersonalContainer
