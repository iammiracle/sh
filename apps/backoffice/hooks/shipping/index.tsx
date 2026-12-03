import Message from '@/components/Common/Message'
import {
  useCreateshippingoptionMutation,
  useDeleteshippingoptionMutation,
  useGetshippingoptionsLazyQuery,
  useUpdateshippingoptionMutation
} from '@/graphql/generated/schema'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import {
  closeShippingModal,
  deleteShippingOption,
  setShippingOptions,
  updateShippingOption
} from '@/redux/shipping/shipping.reducer'
import { ILocalShippingOption, IShippingOptions } from '@/redux/types/shipping'
import { useEffect } from 'react'

// This Hook create a shipping option and sets the option in state
export const useCreateShippingOption = () => {
  const dispatch = useAppDispatch()
  const [createShipping, { loading }] = useCreateshippingoptionMutation({
    onError: (error) => {
      Message.error(error.message)
    }
  })

  // Loading state
  useEffect(() => {
    if (loading) {
      Message.loading('Creating shipping!', 'createShippingOption')
    } else {
      Message.destroy('createShippingOption')
    }
  }, [loading])

  /**
   * Returns booleans for success states
   */

  const createShippingOptionFunc = async (
    option: ILocalShippingOption
  ): Promise<boolean> => {
    const { data, errors } = await createShipping({
      variables: {
        shipping: {
          description: option.comments,
          estimatedDeliveryDaysFrom: '1',
          estimatedDeliveryDaysTo: '2',
          name: option.name,
          price: option.price,
          visibleOnCheckout: option.visibleOnCheckout
        }
      }
    })

    if (data?.createShipping?.ok) {
      const newOption: Omit<ILocalShippingOption, 'localOption'> & {
        localOption?: boolean
      } = { ...option }
      delete newOption.localOption
      dispatch(
        updateShippingOption({
          option: {
            ...newOption,
            uuid: data.createShipping.shipping?.uuid,
            shippingType: 'SHIPPING'
          }
        })
      )
      dispatch(closeShippingModal())
      Message.success('Created successfully!')
      return true
    }
    if (data?.createShipping?.errors) {
      Message.error(data.createShipping.errors[0]?.messages as string)
      return false
    }

    if (errors) {
      Message.error(errors[0].message)
      return false
    }

    return false
  }

  return { loading, createShippingOptionFunc }
}

// This Hook updates a shipping option and updates the option in state
export const useUpdateShippingOption = () => {
  const dispatch = useAppDispatch()
  const [updateShipping, { loading }] = useUpdateshippingoptionMutation({
    onError: (error) => {
      Message.error(error.message)
    }
  })
  // Loading state
  useEffect(() => {
    if (loading) {
      Message.loading('Updating shipping!', 'updateShippingOption')
    } else {
      Message.destroy('updateShippingOption')
    }
  }, [loading])

  /**
   * Returns booleans for success states
   */

  const updateShippingOptionFunc = async (
    option: ILocalShippingOption
  ): Promise<boolean> => {
    const { data, errors } = await updateShipping({
      variables: {
        uuid: option.uuid,
        shipping: {
          description: option.comments,
          estimatedDeliveryDaysFrom: '1',
          estimatedDeliveryDaysTo: '2',
          name: option.name,
          price: option.price,
          visibleOnCheckout: option.visibleOnCheckout
        }
      }
    })

    if (data?.updateShipping?.ok) {
      const newOption: Omit<ILocalShippingOption, 'localOption'> & {
        localOption?: boolean
      } = { ...option }
      delete newOption.localOption
      dispatch(
        updateShippingOption({
          option: {
            ...newOption,
            uuid: data.updateShipping.shipping?.uuid,
            shippingType: 'SHIPPING'
          }
        })
      )
      dispatch(closeShippingModal())
      Message.success('Updated successfully!')
      return true
    }
    if (data?.updateShipping?.errors) {
      Message.error(data.updateShipping.errors[0]?.messages as string)
      return false
    }

    if (errors) {
      Message.error(errors[0].message)
      return false
    }

    return false
  }

  return { loading, updateShippingOptionFunc }
}

// This Hook deletes a shipping option and deletes the option in state
export const useDeleteShippingOption = () => {
  const dispatch = useAppDispatch()
  const [deleteShipping, { loading }] = useDeleteshippingoptionMutation({
    onError: (error) => {
      Message.error(error.message)
    }
  })

  // Loading state
  useEffect(() => {
    if (loading) {
      Message.loading('Deleting shipping!', 'deleteShippingOption')
    } else {
      Message.destroy('deleteShippingOption')
    }
  }, [loading])

  /**
   * Returns booleans for success states
   */

  const deleteShippingOptionFunc = async (uuid: string): Promise<boolean> => {
    const { data, errors } = await deleteShipping({
      variables: {
        uuid
      }
    })

    if (data?.deleteShipping?.ok) {
      dispatch(
        deleteShippingOption({
          uuid
        })
      )
      dispatch(closeShippingModal())
      Message.success('Deleted successfully!')
      return true
    }
    if (data?.deleteShipping?.errors) {
      Message.error(data.deleteShipping.errors[0]?.messages as string)
      return false
    }

    if (errors) {
      Message.error(errors[0].message)
      return false
    }

    return false
  }

  return { loading, deleteShippingOptionFunc }
}

// Fetches and stores them in state

export const useFetchShippingOptions = () => {
  const { options } = useAppSelector((state) => state.shipping)

  const dispatch = useAppDispatch()

  const [getShipping] = useGetshippingoptionsLazyQuery({
    onCompleted: (data) => {
      const options: IShippingOptions = {}
      data.allShipping?.map(
        (option) =>
          (options[option.uuid as string] = {
            comments: option.description as string,
            name: option.name,
            price: option.price as number,
            shippingType: option.shippingType as string,
            uuid: option.uuid as string,
            visibleOnCheckout: option.visibleOnCheckout,
            hasBeenEdited: false
          })
      )
      dispatch(setShippingOptions({ options }))
    }
  })

  const shippingOptionCount = Object.keys(options).length

  useEffect(() => {
    if (shippingOptionCount === 0) {
      getShipping()
    }
  }, [shippingOptionCount, getShipping])
}
