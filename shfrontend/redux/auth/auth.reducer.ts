interface authSliceState {
  accessToken: string
  refreshToken: string
  userDetails: {
    id: string | number
    firstName: string
    lastName: string
    phoneNumber: string
    email: string
    uuid:string
  } | null
}

import { createSlice } from '@reduxjs/toolkit'

const initialState: authSliceState = {
  userDetails: null,

  accessToken: '',
  refreshToken: ''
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
    },
    SETTOKENS: (
      state,
      payload: { payload: Partial<authSliceState>; type: string }
    ) => {
      state.refreshToken = payload.payload.refreshToken as string
      state.accessToken = payload.payload.accessToken as string
    }
  }
})

// Extract the action creators object and the reducer
const { actions, reducer } = authSlice
// Extract and export each action creator by name
export const { SETTOKENS,SETUSER } = actions
// Export the reducer, either as a default or named export
export default reducer
