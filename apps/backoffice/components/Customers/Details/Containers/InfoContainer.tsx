import Message from '@/components/Common/Message'
import { useDeleteaddressMutation } from '@/graphql/generated/schema'
import { resetCustomerAddress } from '@/redux/customers/customers.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import React, { useEffect } from 'react'
import Info from '../DetailsComponents/Info'

const InfoContainer = () => {
  /**
   * Handle Delete
   */

  const [deleteAddress, deleteAddressStatus] = useDeleteaddressMutation({
    onError: (error) => {
      Message.error(error.message as string)
    }
  })
  useEffect(() => {
    if (deleteAddressStatus.loading) {
      Message.loading('Deleting address', 'deleteAddressLoader')
    } else {
      Message.destroy('deleteAddressLoader')
    }
  }, [deleteAddressStatus.loading])

  const dispatch = useAppDispatch()
  const { addresses } = useAppSelector((state) => state.customers.customer)

  const handleDelete = (uuid: string) => {
    deleteAddress({
      variables: {
        uuid
      },
      onCompleted: ({ deleteAddress }) => {
        if (deleteAddress?.errors) {
          Message.error(deleteAddress.errors[0]?.messages as string)
          return
        }
        if (deleteAddress?.ok) {
          Message.success('Deleted address successfully!')

          const otherAddresses =
            addresses?.filter((address) => address.addressUUID !== uuid) || []

          dispatch(resetCustomerAddress(otherAddresses))
        }
      }
    })
  }

  return <Info handleDelete={handleDelete} />
}

export default InfoContainer
