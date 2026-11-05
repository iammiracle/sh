import React from 'react'
import ShippingTable from '../Views/ShippingTable'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { openShippingModal } from '@/redux/shipping/shipping.reducer'
import { IShippingOption } from '@/redux/types/shipping'
import { usedeleteShippingOption } from '@/hooks/shipping'

const ShippingTableContainer = () => {
  // Read values from redux
  const { options } = useAppSelector((state) => state.shipping)
  const dispatch = useAppDispatch()

  const handleEdit = (option: IShippingOption) => {
    dispatch(openShippingModal({ uuid: option.uuid }))
  }

  // Delete option
  const deleteShipping = usedeleteShippingOption()
  const handleDelete = (uuid: string) => {
    deleteShipping.deleteShippingOptionFunc(uuid)
  }
  return (
    <ShippingTable
      options={Object.values(options)}
      handleEdit={handleEdit}
      handleDelete={handleDelete}
    />
  )
}

export default ShippingTableContainer
