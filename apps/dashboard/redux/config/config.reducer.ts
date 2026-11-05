import { createSlice } from '@reduxjs/toolkit'

interface ConfigState {
  countries: {
    code: string
    name: string
  }[]
  timezones: {
    label: string
    value: string
  }[]
  languages: {
    label: string
    value: string
  }[]
}

const initialState: ConfigState = {
  countries: [],
  timezones: [],
  languages: []
}
/**
 * Contains application wide configurations
 */
const configSlice = createSlice({
  initialState,
  name: 'config',
  reducers: {
    setLanguagesTimezonesCountries: (
      state,
      payload: { payload: Partial<ConfigState> }
    ) => {
      state.countries = payload.payload.countries as []
      state.languages = payload.payload.languages as []
      state.timezones = payload.payload.timezones as []
    }
  }
})

const { actions, reducer } = configSlice
export const { setLanguagesTimezonesCountries } = actions
export default reducer
