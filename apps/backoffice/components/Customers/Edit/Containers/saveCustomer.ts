import Message from '@/components/Common/Message'
import { IAddress } from '@/redux/constants'

import type { CustomerMutations } from './useCustomerMutations'

export interface CustomerFormValues {
  id?: string
  uuid?: string
  email?: string
  firstName?: string
  lastName?: string
  phoneNumber?: string
  notes?: string
  editAddress?: IAddress
}

export const saveCustomer = async (
  values: CustomerFormValues,
  uuid: string | undefined,
  {
    createCustomer,
    updateCustomer,
    createAddress,
    updateAddress
  }: CustomerMutations
) => {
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
