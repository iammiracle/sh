import { createSlice } from '@reduxjs/toolkit'
import { IAddress } from '../constants'
import { User, UserState } from '../types/user'

const initialState: UserState = {
  editUser: <any>{},
  user: {
    firstName: '',
    lastName: '',
    email: '',
    addressLine1: '',
    phoneNumber: '',
    city: '',
    displayName: '',
    id: '',
    state: '',
    street: '',
    customerUUID: '',
    country: '',
    addressUUID: ''
  },
  showModal: false
}

const UsersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    updateUserField: (
      state,
      payload: {
        payload: { value: string | number | string[]; fieldName: string }
        type: string
      }
    ) => {
      state.editUser[payload.payload.fieldName] = payload.payload.value
      state.user[payload.payload.fieldName] = payload.payload.value
      state.editUser['id'] = state.user.id
      state.editUser['uuid'] = state.user.uuid
    },
    clearUserState: (state) => {
      state.editUser = {}
      state.user = initialState.user
    },
    defaultUserValues: (state, payload: { payload: User }) => {
      state.user = payload.payload
    },
    handleUserModal: (state, payload: { payload: boolean }) => {
      state.showModal = payload.payload
    },
    editUserAddress: (state, payload: { payload: IAddress }) => {
      state.editUser['id'] = state.user.id
      state.editUser['uuid'] = state.user.uuid
      state.user.street = payload.payload.street
      state.user.city = payload.payload.city
      state.user.country = payload.payload.country
      state.user.zip = payload.payload.zip
      state.user.state = payload.payload.state
      state.editUser.street = payload.payload.street
      state.editUser.city = payload.payload.city
      state.editUser.country = payload.payload.country
      state.editUser.zip = payload.payload.zip
      state.editUser.state = payload.payload.state
    }
  }
})

const { actions, reducer } = UsersSlice
export const {
  updateUserField,
  clearUserState,
  defaultUserValues,
  handleUserModal,
  editUserAddress
} = actions
export default reducer
