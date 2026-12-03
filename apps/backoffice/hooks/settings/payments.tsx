import Message from '@/components/Common/Message'
import {
  CreatepayoutMutation,
  useCreatepayoutMutation,
  useGetpayoutLazyQuery,
  useUpdatepayoutMutation
} from '@/graphql/generated/schema'
import { updateBusinessMiniState } from '@/redux/business/business.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { IBankDetails } from '@/redux/types/business'
import { useEffect } from 'react'

export const fieldVerifier = (fieldName: string, value?: string) => {
  if (!value || value.length === 0) {
    Message.error(`${fieldName} is required`)
    return true
  }
  return false
}

export const useCreatePayout = () => {
  const [createPayout, { loading, data }] = useCreatepayoutMutation({
    onError: (error) => {
      Message.error(error.message)
    }
  })

  useEffect(() => {
    if (loading) {
      Message.loading('Saving payout account', 'createPayoutLoader')
    } else {
      Message.destroy('createPayoutLoader')
    }
  }, [loading])

  const handleCreateFunc = async (
    values: Partial<IBankDetails>
  ): Promise<{
    status: boolean
    data?: CreatepayoutMutation | null | undefined
  }> => {
    // Check if all the fields are field

    if (fieldVerifier('accountBankCode', values.accountBankCode))
      return { status: false }

    // if (fieldVerifier('accountBankName', values.accountBankName))
    //   return { status: false }

    if (fieldVerifier('accountCountry', values.accountCountry))
      return { status: false }

    if (fieldVerifier('accountCurrency', values.accountCurrency))
      return { status: false }

    if (fieldVerifier('accountHolderName', values.accountHolderName))
      return { status: false }

    if (fieldVerifier('accountNumber', values.accountNumber))
      return { status: false }

    const { data } = await createPayout({
      variables: {
        input: {
          accountBankCode: values.accountBankCode,
          accountBankName: values.accountBankName,
          accountCountry: values.accountCountry,
          accountCurrency: values.accountCurrency,
          accountHolderName: values.accountHolderName,
          accountNumber: values.accountNumber
        }
      }
    })

    if (data?.createPayout?.ok) {
      Message.success('Payout account saved successfully')
      return { status: true, data }
    }

    if (data?.createPayout?.errors) {
      Message.error(data.createPayout.errors[0]?.messages as string)
      return { status: false }
    }

    return { status: false }
  }

  return { handleCreateFunc, loading, data }
}

/*
Update payout
*/

export const useUpdatePayout = () => {
  const [updatePayout, { loading, data }] = useUpdatepayoutMutation({
    onError: (error) => {
      Message.error(error.message)
    }
  })

  useEffect(() => {
    if (loading) {
      Message.loading('Saving payout account', 'createPayoutLoader')
    } else {
      Message.destroy('createPayoutLoader')
    }
  }, [loading])

  const handleUpdateFunc = async (
    values: Partial<IBankDetails>
  ): Promise<boolean> => {
    const { data } = await updatePayout({
      variables: {
        uuid: values.uuid,
        input: {
          accountBankCode: values.accountBankCode,
          accountBankName: values.accountBankName,
          accountCountry: values.accountCountry,
          accountCurrency: values.accountCurrency,
          accountHolderName: values.accountHolderName,
          accountNumber: values.accountNumber
        }
      }
    })

    if (data?.updatePayout?.ok) {
      Message.success('Payout account updated successfully')
      return true
    }

    if (data?.updatePayout?.errors) {
      Message.error(data.updatePayout.errors[0]?.messages as string)
      return false
    }

    return false
  }

  return { handleUpdateFunc, loading, data }
}

/**
 * Fetch payouts
 */

export const useFetchPayouts = () => {
  // Fetch data
  const dispatch = useAppDispatch()
  const { uuid } = useAppSelector((state) => state.business.bankDetails)
  const [fetch, { loading }] = useGetpayoutLazyQuery({
    onCompleted: ({ getPayouts }) => {
      if (getPayouts && getPayouts.length > 0) {
        const payout = getPayouts[0]
        dispatch(
          updateBusinessMiniState({
            ministate: 'bankDetails',
            business: {
              bankDetails: {
                accountBankCode: payout.accountBankCode || '',
                accountBankName: payout.accountBankName || '',
                accountCountry: payout.accountCountry || '',
                accountCurrency: payout.accountCurrency || '',
                accountHolderName: payout.accountHolderName || '',
                accountNumber: payout.accountNumber || '',
                uuid: payout.uuid || ''
              }
            }
          })
        )
      }
    }
  })

  useEffect(() => {
    if (uuid.length === 0) {
      fetch()
    }
  }, [fetch, uuid.length])

  //   Loading state
  useEffect(() => {
    if (loading) {
      Message.loading(
        'Fetching payout account, just a sec!',
        'fetchPayoutLoader'
      )
    } else {
      Message.destroy('fetchPayoutLoader')
    }
  }, [loading])

  return { loading }
}
