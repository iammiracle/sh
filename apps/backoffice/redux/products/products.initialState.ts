import { ProductState } from '../types/product'

export const initialState: ProductState = {
  products: {},
  variants: {
    editAttrVal: false,
    attrLineId: '',
    editVariants: [],
    attr: '',
    options: [],
    attrValues: [],
    id: '',
    uuid: ''
  },
  editProduct: {},
  productVariantModal: {
    open: false,
    optionId: ''
  },
  product: {
    category: { id: '', name: '' },
    collections: [],
    description: '',
    id: '',
    uuid: '',
    images: [],
    metaDescription: '',
    name: '',
    pageTitle: '',
    price: 0,
    productType: '',
    sku: '',
    stockQuantity: 0,
    measurementValue: 0,
    measurementUnit: '',
    tags: []
  }
}
