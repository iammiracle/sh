interface authSliceState {
  tenants:
    | {
        id: string;
        businessName?: string;
      }[]
    | [];
  domains: string;
  accessToken: string;
  refreshToken: string;
  userDetails: {
    email: string;
    phoneNumber: string;
  } | null;
}

import { createSlice } from "@reduxjs/toolkit";

const initialState: authSliceState = {
  userDetails: null,
  tenants: [],
  domains: "",
  accessToken: "",
  refreshToken: "",
};
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    LOGIN: (
      state,
      payload: { payload: Partial<authSliceState>; type: string }
    ) => {
      state.accessToken = payload.payload.accessToken as string;
      state.tenants = payload.payload.tenants as [];
      state.domains = payload.payload.domains as string;
      state.refreshToken = payload.payload.refreshToken as string;
      state.userDetails = {
        ...state.userDetails,
        ...payload.payload.userDetails!,
      };
    },
  },
});

// Extract the action creators object and the reducer
const { actions, reducer } = authSlice;
// Extract and export each action creator by name
export const { LOGIN } = actions;
// Export the reducer, either as a default or named export
export default reducer;
