import {
  useCreatePayout,
  useFetchPayouts,
  useUpdatePayout
} from '@/hooks/settings/payments'
import { updateBusinessMiniState } from '@/redux/business/business.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { IBankDetails } from '@/redux/types/business'
import { bankList } from '@/utils/ng_banks'
import React, { useState } from 'react'
import BankDetails from '../Views/BankDetails'

const BankDetailsContainer = () => {
  // Fetch payouts
  const fetchPayouts = useFetchPayouts()

  // Read data from redux
  const { bankDetails } = useAppSelector((state) => state.business)

  // Update values

  const [
    {
      accountNumber,
      accountBankCode,
      accountBankName,
      accountCountry,
      accountCurrency,

      edited
    },
    setBankDetails
  ] = useState<Partial<IBankDetails>>({})

  const handleUpdate = (fieldName: string, value: string) => {
    if (fieldName === 'bankName') {
      const { code, name } = JSON.parse(value)
      setBankDetails((prev) => ({
        ...prev,
        accountBankCode: code,
        accountBankName: name,
        edited: true
      }))
      return
    }

    setBankDetails((prev) => ({ ...prev, [fieldName]: value, edited: true }))
  }

  // Update values in redux
  //   Save values
  const dispatch = useAppDispatch()

  const updateReduxValue = (uuid: string, accountName: string) => {
    dispatch(
      updateBusinessMiniState({
        ministate: 'bankDetails',
        business: {
          bankDetails: {
            uuid: uuid,
            accountBankCode: accountBankCode || bankDetails.accountBankCode,
            accountNumber: accountNumber || bankDetails.accountNumber,
            accountBankName: accountBankName || bankDetails.accountBankName,
            accountCountry: accountCountry || bankDetails.accountCountry,
            accountCurrency: accountCurrency || bankDetails.accountCurrency,
            accountHolderName: accountName
          }
        }
      })
    )
    setBankDetails({})
  }

  const { handleCreateFunc, loading } = useCreatePayout()
  const updatePayout = useUpdatePayout()

  const handleSave = async () => {
    if (bankDetails.uuid.length > 0) {
      // Update bankDetails

      const success = await updatePayout.handleUpdateFunc({
        accountNumber,
        accountBankCode,
        accountBankName,
        accountCountry,
        accountCurrency,

        uuid: bankDetails.uuid
      })
      if (success)
        updateReduxValue(
          bankDetails.uuid,
          updatePayout.data?.updatePayout?.payout?.accountHolderName || ''
        )
      return
    }

    // Create payment

    const { status, data } = await handleCreateFunc({
      accountNumber,
      accountBankCode,
      accountBankName,
      accountCountry: 'NG',
      accountCurrency: 'NGN ',
      accountHolderName: 'sellhustle'
    })
    if (status) {
      updateReduxValue(
        data?.createPayout?.payout?.uuid,
        data?.createPayout?.payout?.accountHolderName || ''
      )
    }
  }

  return (
    <BankDetails
      loading={
        loading || updatePayout.loading || !edited || fetchPayouts.loading
      }
      handleSave={handleSave}
      handleUpdate={handleUpdate}
      bankOptions={bankList.map((bank) => ({
        label: bank.name,
        value: JSON.stringify({ code: bank.code, name: bank.name })
      }))}
      data={{
        accountNumber: accountNumber ?? bankDetails.accountNumber,
        accountHolderName: bankDetails.accountHolderName,
        accountBankName: accountBankName ?? bankDetails.accountBankName,
        accountBankCode: accountBankCode ?? bankDetails.accountBankCode,

        accountCountry: accountCountry ?? bankDetails.accountCountry,
        accountCurrency: accountCurrency ?? bankDetails.accountCurrency,
        uuid: bankDetails.uuid
      }}
    />
  )
}

export default BankDetailsContainer
