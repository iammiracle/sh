interface authSliceState {
  userDetails: {
    id: string | number
    firstName: string
    lastName: string
    phoneNumber: string
    email: string
    uuid: string
  } | null
}

import { createSlice } from '@reduxjs/toolkit'

const initialState: authSliceState = {
  userDetails: null
}
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    SETUSER: (
      state,
      payload: { payload: Partial<authSliceState>; type: string }
    ) => {
      state.userDetails = {
        ...state.userDetails,
        ...payload.payload.userDetails!
      }
    }
  }
})

const { actions, reducer } = authSlice
export const { SETUSER } = actions
export default reducer
