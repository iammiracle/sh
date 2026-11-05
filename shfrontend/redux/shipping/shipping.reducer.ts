import { createSlice } from '@reduxjs/toolkit'
import {
  ILocalShippingOption,
  IShipping,
  IShippingOption,
  IShippingOptions
} from '../types/shipping'

const initialState: IShipping = {
  modalOpen: false,
  options: {},
  editOption: {
    comments: '',
    name: '',
    price: 0,
    shippingType: '',
    uuid: '',
    visibleOnCheckout: false,
    hasBeenEdited: false,
    localOption: false
  }
}

const shippingSlice = createSlice({
  name: 'shipping',
  initialState,
  reducers: {
    setShippingOptions: (
      state,
      payload: { payload: { options: IShippingOptions } }
    ) => {
      state.options = payload.payload.options
    },
    editShippingOption: (
      state,
      payload: {
        payload: { option: ILocalShippingOption }
      }
    ) => {
      state.editOption = { ...payload.payload.option }
    },
    openShippingModal: (state, payload: { payload: { uuid: string } }) => {
      const key = payload.payload.uuid
      if (state.options[key]) {
        state.editOption = { ...state.options[key], localOption: false }
      } else {
        state.editOption = { ...state.editOption, uuid: key, localOption: true }
      }

      state.modalOpen = true
    },
    closeShippingModal: (state) => {
      state.modalOpen = false
      state.editOption = initialState.editOption
    },
    updateShippingOption: (
      state,
      payload: { payload: { option: IShippingOption } }
    ) => {
      state.options[payload.payload.option.uuid] = payload.payload.option
    },
    deleteShippingOption: (state, payload: { payload: { uuid: string } }) => {
      delete state.options[payload.payload.uuid]
    }
  }
})

const { actions, reducer } = shippingSlice

export const {
  closeShippingModal,
  editShippingOption,
  openShippingModal,
  setShippingOptions,
  updateShippingOption,
  deleteShippingOption
} = actions
export default reducer
