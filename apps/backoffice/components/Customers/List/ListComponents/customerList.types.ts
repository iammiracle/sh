export interface CustomerDataType {
  id: number | string
  uuid: string

  fullName: string
  firstName: string
  lastName: string
  email: string
  country: string
  phone: string | number
  lastOrder: string

  price: number
}
