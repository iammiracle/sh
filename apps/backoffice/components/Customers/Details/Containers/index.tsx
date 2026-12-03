import Message from '@/components/Common/Message'
import {
  useDeletecustomerMutation,
  useGetcustomerbyuuidLazyQuery
} from '@/graphql/generated/schema'
import {
  clearCustomerState,
  defaultCustomerValues
} from '@/redux/customers/customers.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { useRouter } from 'next/router'
import React, { useEffect } from 'react'
import DetailsComponent from '../DetailsComponents'

const DetailsContainer = () => {
  const dispatch = useAppDispatch()
  const router = useRouter()

  /**
   * Clear customer states
   */
  useEffect(() => {
    dispatch(clearCustomerState())
  }, [dispatch])

  /**
   * Fetch user Data
   */
  const [getCustomerByUUID, { loading }] = useGetcustomerbyuuidLazyQuery({
    onCompleted: ({ getCustomer }) => {
      if (getCustomer) {
        dispatch(
          defaultCustomerValues({
            firstName: getCustomer.firstName,
            lastName: getCustomer.lastName,
            id: getCustomer.id,
            uuid: getCustomer.uuid,
            email: getCustomer.email,
            dateJoined: getCustomer.createdAt,

            addresses:
              getCustomer.addressSet.map((address) => ({
                addressUUID: address.uuid,
                city: address.city as string,
                country: address.country?.name as string,
                state: address.state as string,
                addressLine: address.streetAddress as string,
                zip: address.postalCode as string,
                type: address.addressType as string,
                street: address.streetAddress as string
              })) || [],
            phoneNumber: getCustomer.phoneNumber || '',
            notes: getCustomer.notes || '',
            orders:
              getCustomer.lastTenOrders?.map((order) => ({
                id: order?.id || '',
                items: order?.lines.length || 0,
                orderDate: order?.updatedAt || '',
                paymentMethod:
                  'Unknown',
                total: order?.totalPrice || 0,
                status: order?.status || ''
              })) || []
          })
        )
      }
    },
    fetchPolicy: 'cache-and-network'
  })
  /**
   * Get Id from router query
   */
  useEffect(() => {
    if (router.query.uuid as string) {
      getCustomerByUUID({
        variables: {
          uuid: router.query.uuid as string
        }
      })
    }
  }, [router.query, getCustomerByUUID])

  useEffect(() => {
    if (loading) {
      Message.loading('Fetching customer', 'fetchCustomerByUUID')
    } else {
      Message.destroy('fetchCustomerByUUID')
    }
  }, [loading])

  /**
   * Delete a customer
   */
  const customer = useAppSelector((state) => state.customers.customer)

  const [deleteCustomer, deleteCustomerStatus] = useDeletecustomerMutation({
    onError: (error) => {
      Message.error(error.message)
    },
    onCompleted: ({ deleteCustomer }) => {
      if (deleteCustomer?.errors) {
        Message.error(deleteCustomer.errors[0]?.messages as string)
      }
      if (deleteCustomer?.ok) {
        Message.success('Customer deleted successfully!')
        router.replace('/customers')
      }
    },
    refetchQueries: ['GETALLCUSTOMERS']
  })
  useEffect(() => {
    if (deleteCustomerStatus.loading) {
      Message.loading('Deleting Customer!', 'deleteCustomerLoader')
    } else {
      Message.destroy('deleteCustomerLoader')
    }
  }, [deleteCustomerStatus.loading])

  const handleDelete = () => {
    if (customer.uuid) {
      deleteCustomer({
        variables: {
          uuid: customer.uuid as string
        }
      })
    }
  }

  return <DetailsComponent handleDelete={handleDelete} />
}

export default DetailsContainer
