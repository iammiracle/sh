import { createSlice } from '@reduxjs/toolkit'
import { IAddress } from '../constants'

interface IProduct {
  uuid: string
  name: string
  imageUrl: string
  price: number
  quantity: number
  total: string

  id: string
}

type ShippingAddress = IAddress & {
  phoneNumber?: string
  email?: string
}

type Order = {
  orderNumber?: string
  id?: string
  totalPrice?: number | string

  uuid?: string
  shippingAddress?: ShippingAddress
  products: IProduct[]
  customer?: {
    uuid: string
    firstName: string
    phoneNumber: string
    lastName: string
  }
  partners?: {
    imageUrl: string
  }
  orderStatus:
    | 'PACKED'
    | 'SHIPPED'
    | 'DELIVERED'
    | 'CONFIRMED'
    | 'DRAFT'
    | 'CANCELED'
    | 'RETURNED'
}

const initialState: Order = {
  orderStatus: 'DRAFT',
  products: [],
  customer: {
    firstName: '',
    lastName: '',
    uuid: '',
    phoneNumber: ''
  },
  id: '',
  orderNumber: '',
  totalPrice: 0,
  uuid: '',
  partners: { imageUrl: '' },
  shippingAddress: {}
}

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    addOrder: (state, payload: { payload: Order }) => {
      state.customer = payload.payload.customer
      state.id = payload.payload.id
      state.totalPrice = payload.payload.totalPrice
      state.uuid = payload.payload.uuid
      state.orderStatus = payload.payload.orderStatus
      state.partners = payload.payload.partners
      state.products = payload.payload.products
      state.shippingAddress = payload.payload.shippingAddress
      state.orderNumber = payload.payload.orderNumber
    }
  }
})

const { actions, reducer } = ordersSlice
export const { addOrder } = actions
export default reducer
