export interface IShippingOption {
  price: number
  shippingType: string
  comments: string
  name: string
  hasBeenEdited?: boolean
  visibleOnCheckout: boolean
  uuid: string
}

export type ILocalShippingOption = IShippingOption & {
  localOption: boolean
}

export interface IShipping {
  modalOpen: boolean
  options: IShippingOptions
  editOption: ILocalShippingOption
}

export interface IShippingOptions {
  [key: string]: IShippingOption
}
