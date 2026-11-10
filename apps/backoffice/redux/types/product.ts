export interface IProducts {
  [key: string]: IAllProduct
}

export interface IAllProduct {
  name: string
  uuid: string
  stock: number
  price: number
  category: string
  id: string
  sku: string
}

export interface IAttr {
  id: string
  name: string
  values: {
    id: string
    name: string
  }[]
}

export interface Image {
  url: string
  name: string
  uuid: string
  localImage?: boolean
  variantId?: string
}
export interface Itag {
  id: string
  tag: string
}
export interface ICollection {
  id: string
  uuid: string
  collection: {
    name: string
    id: string
  }
}
export interface ICategory {
  id: string
  name: string
}

export type IVariantValue = {
  name: string
  value: string
  variantId?: string
  id: string
  image?: string
}

export interface IAttrValue {
  id: string
  name: string
  attrId: string
}

export interface IOption {
  id: string // To be used as attr id when localOption is false
  localOption: boolean
  name?: string
}

export interface IVariant {
  id: string
  extraPrice?: number
  quantity?: number
  image?: string
}

export type Product = {
  id?: string
  uuid?: string
  name?: string
  description?: string
  price?: number
  category?: ICategory
  productType?: string
  collections?: ICollection[]
  sku?: string
  stockQuantity?: number
  pageTitle?: string
  metaDescription?: string
  tags?: Itag[]
  images?: Image[]
  measurementValue?: number
  measurementUnit?: string
  currencyCode?: string
} & { [key: string | number]: unknown }

export interface IVariants {
  id?: string
  uuid?: string
  attrValues?: IAttrValue[]
  attrLineId?: string
  editVariants: IVariant[]
  options?: IOption[]
  attr?: IAttr[] | string
  editAttrVal?: boolean
}

export interface ProductState {
  editProduct: Product
  product: Product
  productVariantModal: {
    open: boolean
    optionId: string
  }
  variants: IVariants
  products: IProducts
}
