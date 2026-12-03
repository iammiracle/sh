import Message from '@/components/Common/Message'
import {
  useCreateaddressMutation,
  useUpdateaddressMutation
} from '@/graphql/generated/schema'
import { IAddress } from '@/redux/constants'
import {
  addCustomerAddress,
  clearCustomerEditableAddress,
  closeCustomerDetailsAddressModal,
  resetCustomerAddress,
  setCustomerEditableAddress
} from '@/redux/customers/customers.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import React, { useEffect } from 'react'
import { AddressForm } from '../DetailsComponents/AddressModal'

interface AddressModalContainerProps {
  defaultAddress?: IAddress 
}

const AddressModalContainer = ({
  defaultAddress
}: AddressModalContainerProps) => {
  const { editAddress } = useAppSelector((state) => state.customers.customer)
  const dispatch = useAppDispatch()

  /**
   * Create operations
   */

  const [createAddress, createAddressStatus] = useCreateaddressMutation({
    onError: (error) => {
      Message.destroy('createAddressLoader')
      Message.error(error.message)
    },
    onCompleted: ({ createAddress }) => {
      Message.destroy('createAddressLoader')
      if (createAddress?.errors) {
        Message.error(createAddress.errors[0]?.messages as string)
        return
      }
      if (createAddress?.ok) {
        Message.success('Created address successfully!')
      }
      dispatch(
        addCustomerAddress({
          addressUUID: createAddress?.address?.uuid,
          type: createAddress?.address?.addressType || '',
          street: editAddress?.street,
          city: editAddress?.city,
          country: editAddress?.country,
          zip: editAddress?.zip,
          state: editAddress?.state
        })
      )

      dispatch(clearCustomerEditableAddress())
      dispatch(closeCustomerDetailsAddressModal())
    }
  })

  useEffect(() => {
    if (createAddressStatus.loading) {
      Message.loading('Creating address', 'createAddressLoader')
    } else {
      Message.destroy('createAddressLoader')
    }
  }, [createAddressStatus.loading])

  /**
   * Update operations
   */

  const addresses = useAppSelector(
    (state) => state.customers.customer.addresses
  )

  const [updateAddress, updateAddressStatus] = useUpdateaddressMutation({
    onError: (error) => {
      Message.error(error.message)
      Message.destroy('updateAddressLoader')
    },
    onCompleted: ({ updateAddress }) => {
      Message.destroy('updateAddressLoader')
      if (updateAddress?.errors) {
        Message.error(updateAddress.errors[0]?.messages as string)
        return
      }
      if (updateAddress?.ok) {
        Message.success('Updated address successfully!')
      }

      const findIndex = addresses?.findIndex(
        (address) => address.addressUUID === updateAddress?.address?.uuid
      )
      if (findIndex !== -1) {
        const otherAddresses =
          addresses?.filter(
            (address) => address.addressUUID !== updateAddress?.address?.uuid
          ) || []
        dispatch(resetCustomerAddress([...otherAddresses, { ...editAddress }]))
      }

      dispatch(clearCustomerEditableAddress())
      dispatch(closeCustomerDetailsAddressModal())
    }
  })

  useEffect(() => {
    if (createAddressStatus.loading) {
      Message.loading('Updating address', 'updateAddressLoader')
    } else {
      Message.destroy('updateAddressLoader')
    }
  }, [updateAddressStatus.loading, createAddressStatus.loading])

  const customerUUID = useAppSelector((state) => state.customers.customer.uuid)
  const handleSave = () => {
    //  Check if to save or update
    if (editAddress?.addressUUID) {
      //  Update

      updateAddress({
        variables: {
          uuid: editAddress.addressUUID,
          AddressInput: {
            city: editAddress?.city,
            country: editAddress?.country,

            postalCode: editAddress?.zip,
            state: editAddress?.state,
            streetAddress: editAddress?.street
          }
        }
      })
      return
    }
    //  create

    if (editAddress?.country?.length === 0) {
      Message.error('Country is required')
      return
    }
    if (editAddress?.city?.length === 0) {
      Message.error('City is required')
      return
    }

    createAddress({
      variables: {
        input: {
          city: editAddress?.city,
          country: editAddress?.country,
          customer: customerUUID,
          postalCode: editAddress?.zip,
          state: editAddress?.state,
          addressType: 'shipping',
          streetAddress: editAddress?.street
        }
      }
    })
  }

  /**
   * Autofill fields
   */

  useEffect(() => {
    if (defaultAddress) {
      dispatch(setCustomerEditableAddress(defaultAddress))
    } else {
      dispatch(clearCustomerEditableAddress())
    }
  }, [defaultAddress, dispatch])
  return (
    <AddressForm
      loading={createAddressStatus.loading || updateAddressStatus.loading}
      handleSave={handleSave}
    />
  )
}

export default AddressModalContainer
