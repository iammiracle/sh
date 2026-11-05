import { IAddress } from '../constants'
import { Image } from './common'

export interface ISiteSettings {
  favicon: Image
  logo: Image
  bannerImage: Image
  brandColor: string
  edited?: boolean
}

export interface IBusiness {
  id: string
  businessName: string
  openingHours: string
  closingHours: string
  uuid: string
  phoneNumber: string
  businessEmail: string
  currency: string
  edited?: boolean
}

export interface ISocials {
  twitterUrl: string
  facebookUrl: string
  instagramUrl: string
  youtubeUrl: string
  tiktokUrl: string
  whatsappUrl: string

  edited?: boolean
}

export interface IBankDetails {
  accountNumber: string
  accountHolderName: string
  accountBankCode: string
  accountBankName: string
  accountCurrency: string
  accountCountry: string
  edited?: boolean
  uuid: string
}

export interface ITimezone {
  timezone: string
  edited?: boolean
}

export interface BusinessState {
  sitesettings: ISiteSettings
  address: IAddress
  business: IBusiness
  socials: ISocials
  bankDetails: IBankDetails
  timezone: ITimezone
}
