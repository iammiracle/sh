import React from 'react'
import { useAppSelector } from '@/redux/hooks/hooks'
import Currency from '../Views/Currency'

const CurrencyContainer = () => {
  const { currency } = useAppSelector((state) => state.business.business)

  return <Currency currency={currency || ''} />
}

export default CurrencyContainer
