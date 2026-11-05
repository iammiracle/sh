import Message from '@/components/Common/Message'
import {
  useDeletecustomerMutation,
  useGetallcustomersQuery
} from '@/graphql/generated/schema'
import React, { useEffect } from 'react'
import CustomersList from '../ListComponents/CustomersList'

const CustomerListContainer = () => {
  /**
   * Fetch customer list
   */
  const { data, loading } = useGetallcustomersQuery()

  useEffect(() => {
    if (loading) {
      Message.loading('Fetching customers', 'getAllCustomersLoader')
    } else {
      Message.destroy('getAllCustomersLoader')
    }
  }, [loading])

  /**
   * HandleDelete
   */

  const [deleteCustomer, deleteCustomerStatus] = useDeletecustomerMutation({
    onError: (error) => {
      Message.error(error.message)
    },
    onCompleted: ({ deleteCustomer }) => {
      if (deleteCustomer?.errors) {
        Message.error(deleteCustomer.errors[0]?.messages as string)
      }
      if (deleteCustomer?.ok) {
        Message.success('Deleted customers successfully')
      }
    },
    refetchQueries: ['GETALLCUSTOMERS']
  })

  useEffect(() => {
    if (deleteCustomerStatus.loading) {
      Message.loading('Deleting customer!', 'deleteCustomerByIdLoader')
    } else {
      Message.destroy('deleteCustomerByIdLoader')
    }
  }, [deleteCustomerStatus.loading])

  const handleDelete = (uuid: string) => {
    deleteCustomer({
      variables: {
        uuid
      }
    })
  }

  return (
    <CustomersList
      customers={
        data?.getCustomers
          ? data.getCustomers.map((customer) => ({
              country:
                (customer?.addressSet &&
                  customer?.addressSet.length !== 0 &&
                  customer?.addressSet[0]?.country?.name) ||
                'Unknown',
              lastOrder: customer?.lastOrder?.updatedAt || 'Unknown',
              email: customer?.email || '',
              firstName: customer?.firstName || '',
              lastName: customer?.lastName || '',
              fullName: customer?.firstName + ' ' + customer?.lastName,
              uuid: customer?.uuid || '',

              phone: customer?.phoneNumber || '',
              price: customer?.lastOrder?.totalPrice || 0,
              id: customer?.id || ''
            }))
          : []
      }
      handleDelete={handleDelete}
    />
  )
}

export default CustomerListContainer
