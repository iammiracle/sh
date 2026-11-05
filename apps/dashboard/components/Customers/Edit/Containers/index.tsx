import Message from '@/components/Common/Message'
import {
  useCreateaddressMutation,
  useCreatecustomerMutation,
  useGetcustomerbyuuidLazyQuery,
  useUpdateaddressMutation,
  useUpdatecustomerMutation
} from '@/graphql/generated/schema'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import React, { useEffect } from 'react'
import CustomerEdit from '../Edit/CustomerEdit'
import Router from 'next/router'
import {
  clearCustomerState,
  defaultCustomerValues
} from '@/redux/customers/customers.reducer'

const EditContainer = () => {
  const dispatch = useAppDispatch()

  /**
   * Fetch user
   */
  const { uuid } = useAppSelector((state) => state.customers.customer)
  /**
   * If a uuid already exists, there is no need of fetching a customer
   */
  const [getCustomer] = useGetcustomerbyuuidLazyQuery({
    onError: (error) => {
      Message.error(error.message)
    },
    onCompleted: ({ getCustomer }) => {
      if (getCustomer) {
        dispatch(
          defaultCustomerValues({
            firstName: getCustomer.firstName,
            lastName: getCustomer.lastName,
            id: getCustomer.id,

            uuid: getCustomer.uuid,
            notes: getCustomer.notes || '',
            email: getCustomer.email,
            dateJoined: getCustomer.createdAt,
            addresses:
              getCustomer.addressSet.map((address) => ({
                addressId: address.id,
                city: address.city as string,
                country: address.country?.name as string,
                state: address.state as string,
                addressLine: '',
                zip: address.postalCode as string,
                type: address.addressType as string,
                street: address.streetAddress as string
              })) || []
          })
        )
      }
    }
  })
  useEffect(() => {
    if (!uuid && (Router.query.uuid as string)) {
      getCustomer({
        variables: {
          uuid: Router.query.uuid as string
        }
      })
    }
  }, [Router.query])

  /**
   * Create customer
   */
  //  Clear state if any exists
  useEffect(() => {
    if (!Router.query.uuid as unknown as string) {
      dispatch(clearCustomerState())
    }
  }, [])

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
  const values = useAppSelector((state) => state.customers.editCustomer)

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

  /**
   * Ui interface
   */
  const handleSave = async () => {
    /**
     * If a customer address doesn't exist in state, create a new customer
     */

    if (!values.id || !values.uuid) {
      // Check required fields
      if (!values.email) {
        Message.error('Email required')
        return
      }
      if (!values.firstName) {
        Message.error('FirstName required')
        return
      }
      if (!values.lastName) {
        Message.error('LastName required')
        return
      }

      createCustomer({
        variables: {
          input: {
            email: values.email,
            phoneNumber: values.phoneNumber,
            firstName: values.firstName,
            lastName: values.lastName,
            notes: values.notes
          }
        }
      })
      return
    }

    // const uuid = Router.query.uuid as string
    //  DO an operation on addresses
    if (values.editAddress && Object.values(values.editAddress).length > 0) {
      //  if an address id exists, update the address
      if (
        values.editAddress.addressUUID &&
        (values.editAddress.addressUUID as string) &&
        values.editAddress.addressUUID.length > 0
      ) {
        const { errors, data } = await updateAddress({
          variables: {
            uuid: values.editAddress.addressUUID,
            AddressInput: {
              city: values.editAddress.city,
              country: values.editAddress.country,
              state: values.editAddress.state,
              streetAddress: values.editAddress.street,
              postalCode: values.editAddress.zip
            }
          }
        })
        if (errors || !data?.updateAddress?.ok) {
          return
        }
      } else {
        // Create a new address
        // Check if required fields are present

        if (!values.editAddress.city) {
          Message.error('City is required!')
          return
        }

        if (!values.editAddress.country) {
          Message.error('Country is required!')
          return
        }

        const { errors, data } = await createAddress({
          variables: {
            input: {
              customer: uuid as string,
              city: values.editAddress.city,
              country: values.editAddress.country,
              state: values.editAddress.state,
              postalCode: values.editAddress.zip,
              streetAddress: values.editAddress.street,
              addressType: 'billing'
            }
          }
        })
        if (errors || data?.createAddress?.errors) {
          return
        }
      }
    }

    updateCustomer({
      variables: {
        uuid: values.uuid,
        input: {
          email: values.email,
          phoneNumber: values.phoneNumber,
          firstName: values.firstName,
          lastName: values.lastName,
          notes: values.notes
        }
      }
    })
  }

  return (
    <CustomerEdit
      handleOnSave={handleSave}
      loading={
        createCustomerStatus.loading ||
        updateCustomerStatus.loading ||
        Object.keys(values).length === 0
      }
    />
  )
}

export default EditContainer
