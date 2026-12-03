import Message from '@/components/Common/Message'
import { useGetcustomerbyuuidLazyQuery } from '@/graphql/generated/schema'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import React, { useEffect } from 'react'
import CustomerEdit from '../Edit/CustomerEdit'
import Router from 'next/router'
import {
  clearCustomerState,
  defaultCustomerValues
} from '@/redux/customers/customers.reducer'
import { useCustomerMutations } from './useCustomerMutations'
import { saveCustomer } from './saveCustomer'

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
  }, [getCustomer, uuid])

  /**
   * Create customer
   */
  //  Clear state if any exists
  useEffect(() => {
    if (!Router.query.uuid as unknown as string) {
      dispatch(clearCustomerState())
    }
  }, [dispatch])

  const {
    createCustomer,
    updateCustomer,
    createAddress,
    updateAddress,
    createCustomerStatus,
    updateCustomerStatus
  } = useCustomerMutations()

  const values = useAppSelector((state) => state.customers.editCustomer)

  /**
   * Ui interface
   */
  const handleSave = () =>
    saveCustomer(values, uuid, {
      createCustomer,
      updateCustomer,
      createAddress,
      updateAddress
    })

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
