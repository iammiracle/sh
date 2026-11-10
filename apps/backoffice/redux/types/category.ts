export interface MetaData {
  name: string
  url: string
}

export interface IImage {
  url: string
  name: string
}
export type ICategory = {
  id?: string
  uuid?: string
  name?: string
  description?: string
  src?: string
  parentCategory?: string

  pageTitle?: string
  metaDescription?: string
  metaDataList?: MetaData[]
  imageList?: IImage
} & { [key: string | number]: unknown }

export interface ICategoriesCategory {
  id: string
  uuid: string
  imageUrl: string
  name: string
  products: number
  subCategories: number
}

export interface ICategories {
  [key: string]: ICategoriesCategory
}
