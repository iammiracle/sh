import { createSlice } from '@reduxjs/toolkit'
import { BusinessState } from '../types/business'

const initialState: BusinessState = {
  timezone: { timezone: '' },
  sitesettings: {
    favicon: {
      name: '',
      url: ''
    },
    logo: {
      name: '',
      url: ''
    },
    bannerImage: {
      name: '',
      url: ''
    },
    brandColor: ''
  },
  address: {
    city: '',

    country: '',
    state: '',
    street: '',
    addressUUID: '',
    zip: '',
    type: ''
  },
  business: {
    id: '',

    businessEmail: '',

    currency: '',
    businessName: '',
    closingHours: '',
    openingHours: '',

    phoneNumber: '',

    uuid: ''
  },
  bankDetails: {
    accountBankCode: '',
    accountNumber: '',
    accountBankName: '',
    accountCountry: '',
    accountCurrency: '',
    accountHolderName: '',
    uuid: ''
  },
  socials: {
    facebookUrl: '',
    instagramUrl: '',
    twitterUrl: '',
    youtubeUrl: '',

    tiktokUrl: '',
    whatsappUrl: ''
  }
}

const businessSlice = createSlice({
  name: 'business',
  initialState,
  reducers: {
    businessDefaultValues: (state, payload: { payload: BusinessState }) => {
      state.address = payload.payload.address
      state.bankDetails = payload.payload.bankDetails
      state.business = payload.payload.business
      state.sitesettings = payload.payload.sitesettings
      state.socials = payload.payload.socials
      state.timezone = payload.payload.timezone
    },

    updateBusinessMiniState: (
      state,
      payload: {
        payload: {
          ministate:
            | 'socials'
            | 'siteSettings'
            | 'businessSettings'
            | 'timezones'
            | 'bankDetails'
            | 'address'
          business: Partial<BusinessState>
        }
      }
    ) => {
      if (payload.payload.ministate === 'socials') {
        state.socials = {
          ...state.socials,
          ...payload.payload.business.socials
        }
      }
      if (payload.payload.ministate === 'siteSettings') {
        state.sitesettings = {
          ...state.sitesettings,
          ...payload.payload.business.sitesettings
        }
      }
      if (payload.payload.ministate === 'bankDetails') {
        state.bankDetails = {
          ...state.bankDetails,
          ...payload.payload.business.bankDetails
        }
      }
      if (payload.payload.ministate === 'address') {
        state.address = {
          ...state.address,
          ...payload.payload.business.address
        }
      }
      if (payload.payload.ministate === 'timezones') {
        state.timezone = {
          ...state.timezone,
          ...payload.payload.business.timezone
        }
      }
      if (payload.payload.ministate === 'businessSettings') {
        state.business = {
          ...state.business,
          ...payload.payload.business.business
        }
      }
    }
  }
})

const { reducer, actions } = businessSlice
export const { businessDefaultValues, updateBusinessMiniState } = actions
export default reducer
