import { useFetchShippingOptions } from '@/hooks/shipping'
import { useAppDispatch } from '@/redux/hooks/hooks'
import { openShippingModal } from '@/redux/shipping/shipping.reducer'
import React from 'react'
import Shipping from '../Views'

const ShippingContainer = () => {
  const dispatch = useAppDispatch()
  const handleOpenModal = () => {
    dispatch(openShippingModal({ uuid: Date.now().toString() }))
  }

  // Fetch shipping options
  useFetchShippingOptions()

  return <Shipping handleOpenModal={handleOpenModal} />
}

export default ShippingContainer
