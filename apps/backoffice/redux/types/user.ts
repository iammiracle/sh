import { Image } from './common'

export type User = {
  id?: string
  firstName?: string
  lastName?: string
  email?: string
  displayName?: string
  phoneNumber?: string
  dob?: string | Date
  state?: string
  street?: string
  city?: string
  zip?: string
  country?: string

  language?: string
  dateFormat?: string
  timezone?: string
  image?: Image
  addressUUID?: string
  uuid?: string
} & { [key: string | number]: unknown }

export interface UserState {
  editUser: User
  user: User
  showModal: boolean
}
