import {
  usecreateShippingOption,
  useupdateShippingOption
} from '@/hooks/shipping'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import {
  closeShippingModal,
  editShippingOption
} from '@/redux/shipping/shipping.reducer'
import { ILocalShippingOption } from '@/redux/types/shipping'
import React from 'react'
import ShippingModal from '../Views/ShippingModal'

const ShippingModalContainer = () => {
  // Read data from redux
  const { modalOpen, editOption } = useAppSelector((state) => state.shipping)
  const dispatch = useAppDispatch()

  const handleClose = () => {
    dispatch(closeShippingModal())
  }

  //   Handle option edit
  const handleEdit = (option: ILocalShippingOption) => {
    dispatch(editShippingOption({ option: { ...option, hasBeenEdited: true } }))
  }

  //   Handle save
  const createShipping = usecreateShippingOption()
  const updateShipping = useupdateShippingOption()

  const handleSave = async () => {
    if (editOption.localOption) {
      return await createShipping.createShippingOptionFunc(editOption)
    }
    await updateShipping.updateShippingOptionFunc(editOption)
  }

  return (
    <ShippingModal
      loading={
        createShipping.loading ||
        updateShipping.loading ||
        editOption.hasBeenEdited === false ||
        editOption.name === ''
      }
      handleSave={handleSave}
      handleEdit={handleEdit}
      modalOpen={modalOpen}
      handleModalClose={handleClose}
      option={editOption}
    />
  )
}

export default ShippingModalContainer
