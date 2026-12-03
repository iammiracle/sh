import Message from '@/components/Common/Message'
import {
  useCreateaddressMutation,
  useCreatecustomerMutation,
  useUpdateaddressMutation,
  useUpdatecustomerMutation
} from '@/graphql/generated/schema'
import Router from 'next/router'
import { useEffect } from 'react'

export type CustomerMutations = {
  createCustomer: ReturnType<typeof useCreatecustomerMutation>[0]
  updateCustomer: ReturnType<typeof useUpdatecustomerMutation>[0]
  createAddress: ReturnType<typeof useCreateaddressMutation>[0]
  updateAddress: ReturnType<typeof useUpdateaddressMutation>[0]
}

export const useCustomerMutations = () => {
  /**
   * Create customer
   */
  const [createCustomer, createCustomerStatus] = useCreatecustomerMutation({
    onError: (error) => {
      if (error) {
        Message.error(error.message)
      }
    },
    onCompleted: ({ createCustomer }) => {
      if (createCustomer?.errors) {
        Message.error(createCustomer.errors[0]?.messages as string)
      }
      if (createCustomer?.ok) {
        Message.success('Customer created successfully')
        Router.replace('/customer/edit?uuid=' + createCustomer.customer?.uuid)
      }
    }
  })

  useEffect(() => {
    if (createCustomerStatus.loading) {
      Message.loading('Creating customer!', 'createCustomerLoader')
    } else {
      Message.destroy('createCustomerLoader')
    }
  }, [createCustomerStatus.loading])

  /**
   * Update customer
   */
  const [updateCustomer, updateCustomerStatus] = useUpdatecustomerMutation({
    onError: (error) => {
      Message.error(error.message)
    },
    onCompleted: ({ updateCustomer }) => {
      if (updateCustomer?.errors) {
        Message.error(updateCustomer.errors[0]?.messages as string)
      }
      if (updateCustomer?.ok) {
        Message.success('Customer updated successfully!')
        Router.push('/customer/details?uuid=' + updateCustomer.customer?.uuid)
      }
    },
    refetchQueries: ['GETALLCUSTOMERS']
  })

  /**
   * Create addresses
   */

  const [createAddress, createAddressStatus] = useCreateaddressMutation({
    onError: (error) => {
      Message.error(error.message)
    },
    onCompleted: (data) => {
      if (data.createAddress?.errors) {
        Message.error(data.createAddress.errors[0]?.messages as string)
      }
    }
  })
  /**
   * Update Addresses
   */

  const [updateAddress, updateAddressStatus] = useUpdateaddressMutation({
    onError: (error) => {
      Message.error(error.message)
    },
    onCompleted: ({ updateAddress }) => {
      if (updateAddress?.errors) {
        Message.error(updateAddress.errors[0]?.messages as string)
      }
    }
  })

  /**
   * Update Customer unified loading state
   */

  useEffect(() => {
    if (
      updateAddressStatus.loading ||
      updateCustomerStatus.loading ||
      createAddressStatus.loading
    ) {
      Message.loading('Updating customer!', 'updateCustomerLoader')
    } else {
      Message.destroy('updateCustomerLoader')
    }
  }, [
    updateAddressStatus.loading,
    updateCustomerStatus.loading,
    createAddressStatus.loading
  ])

  return {
    createCustomer,
    updateCustomer,
    createAddress,
    updateAddress,
    createCustomerStatus,
    updateCustomerStatus,
    createAddressStatus,
    updateAddressStatus
  }
}
