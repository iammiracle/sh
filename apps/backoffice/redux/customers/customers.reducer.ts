import { createSlice } from '@reduxjs/toolkit'
import { IAddress } from '../constants'

export interface Order {
  id: string
  items: number
  orderDate: string
  total: number
  status: string
  paymentMethod: string
}

interface CustomerDetailsAddressModal {
  open: boolean
  defaultAddress?: IAddress
}

type Customer = {
  id?: string
  firstName?: string
  lastName?: string
  email?: string
  phoneNumber?: string
  notes?: string
  addresses?: IAddress[]
  uuid?: string
  dateJoined?: string
  orders?: Order[]
  editAddress?: IAddress
} & { [key: string | number]: unknown }

interface CustomerState {
  editCustomer: Customer
  customer: Customer
  customerDetailsAddressModal: CustomerDetailsAddressModal
}

const initialState: CustomerState = {
  editCustomer: {},
  customer: {
    firstName: '',
    lastName: '',
    email: '',

    phoneNumber: '',
    uuid: '',
    id: '',
    dateJoined: '',
    addresses: [],
    editAddress: {
      city: '',
      zip: '',
      country: '',
      state: '',
      addressUUID: '',
      type: '',
      street: ''
    }
  },
  customerDetailsAddressModal: {
    open: false
  }
}

const CustomersSlice = createSlice({
  name: 'customers',
  initialState,
  reducers: {
    updateCustomerField: (
      state,
      payload: {
        payload: { value: string | number | string[]; fieldName: string }
        type: string
      }
    ) => {
      state.editCustomer[payload.payload.fieldName] = payload.payload.value
      state.customer[payload.payload.fieldName] = payload.payload.value
      state.editCustomer['id'] = state.customer.id
      state.editCustomer['uuid'] = state.customer.uuid
    },
    clearCustomerState: (state) => {
      state.editCustomer = {}
      state.customer = initialState.customer
    },

    defaultCustomerValues: (state, payload: { payload: Customer }) => {
      state.customer = payload.payload
    },
    addCustomerAddress: (state, payload: { payload: IAddress }) => {
      state.customer.addresses?.push(payload.payload)
    },
    resetCustomerAddress: (state, payload: { payload: IAddress[] }) => {
      state.customer.addresses = payload.payload
    },

    setCustomerEditableAddress: (state, payload: { payload: IAddress }) => {
      state.customer.editAddress = payload.payload
    },
    updateCustomerEditableAddress: (
      state,
      payload: { payload: Partial<IAddress> }
    ) => {
      state.editCustomer['id'] = state.customer.id
      state.editCustomer['uuid'] = state.customer.uuid
      state.customer.editAddress = payload.payload
      state.editCustomer.editAddress = state.customer.editAddress
    },
    clearCustomerEditableAddress: (state) => {
      state.customer.editAddress = {
        city: '',
        zip: '',
        country: '',
        state: '',
        addressUUID: '',
        type: '',
        street: ''
      }
      state.editCustomer.editAddress = {}
    },
    openCustomerDetailsAddressModal: (
      state,
      payload: { payload: IAddress | undefined }
    ) => {
      state.customerDetailsAddressModal.open = true
      state.customerDetailsAddressModal.defaultAddress = payload.payload
    },
    closeCustomerDetailsAddressModal: (state) => {
      state.customerDetailsAddressModal = {
        open: false,
        defaultAddress: undefined
      }
      state.editCustomer = {}
      state.customer.editAddress = {
        city: '',
        zip: '',
        country: '',
        state: '',
        addressUUID: '',
        type: '',
        street: ''
      }
    }
  }
})

const { actions, reducer } = CustomersSlice
export const {
  updateCustomerField,
  clearCustomerState,
  defaultCustomerValues,
  addCustomerAddress,
  setCustomerEditableAddress,
  updateCustomerEditableAddress,
  clearCustomerEditableAddress,
  resetCustomerAddress,
  closeCustomerDetailsAddressModal,
  openCustomerDetailsAddressModal
} = actions
export default reducer
