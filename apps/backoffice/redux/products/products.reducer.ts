import { createSlice } from '@reduxjs/toolkit'
import {
  IAllProduct,
  IAttr,
  IAttrValue,
  ICategory,
  ICollection,
  Image,
  IOption,
  IProducts,
  Itag,
  IVariant,
  IVariants,
  Product,
  ProductState
} from '../types/product'

const initialState: ProductState = {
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
  editProduct: <any>{},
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

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    /**
     *
     * OPERATIONS FOR ALL PRODUCTS PAGE
     */
    setProducts: (state, payload: { payload: { products: IProducts } }) => {
      state.products = payload.payload.products
    },
    deleteProductsProduct: (
      state,
      payload: { payload: { productUUID: string } }
    ) => {
      delete state.products[payload.payload.productUUID]
    },

    updateProductsProduct: (
      state,
      payload: { payload: { product: IAllProduct } }
    ) => {
      console.log(payload.payload.product)
      state.products[payload.payload.product.uuid] = payload.payload.product
    },

    /**
     * Operations for update/create pages
     *
     */

    updateProductField: (
      state,
      payload: {
        payload: {
          value: string | number | string[] | ICategory
          fieldName: string
        }
      }
    ) => {
      state.editProduct[payload.payload.fieldName] = payload.payload.value
      state.product[payload.payload.fieldName] = payload.payload.value
      state.editProduct['id'] = state.product.id
      state.editProduct['uuid'] = state.product.uuid
    },
    clearProductState: (state) => {
      state.editProduct = {}
      state.product = initialState.product
      state.variants = initialState.variants
      state.productVariantModal = initialState.productVariantModal
    },
    productDefaultValues: (state, payload: { payload: Partial<Product> }) => {
      state.product = { ...state.product, ...payload.payload }
    },
    addProductImage: (
      state,
      payload: {
        payload: Image
      }
    ) => {
      state.editProduct['uuid'] = state.product.uuid
      state.editProduct['id'] = state.product.id
      state.product.images?.push(payload.payload)
      if (state.editProduct.images) {
        state.editProduct.images?.push(payload.payload)
        return
      }
      state.editProduct.images = [{ ...payload.payload }]
    },
    removeProductImage: (
      state,
      payload: {
        payload: string
      }
    ) => {
      state.product.images = state.product.images?.filter(
        (image) => image.uuid !== payload.payload
      )
      if(state.editProduct.images){
        state.editProduct.images = state.editProduct.images?.filter(
          (img) => img.uuid !== payload.payload
        )
      }    
    },
    addProductTag: (
      state,
      payload: {
        payload: {
          value: Itag
        }
      }
    ) => {
      state.editProduct['uuid'] = state.product.uuid

      state.editProduct['id'] = state.product.id

      state.product.tags?.push(payload.payload.value)
      state.editProduct.tags = state.product.tags
    },
    removeProductTag: (
      state,
      payload: {
        payload: {
          tag?: string
        }
      }
    ) => {
      state.editProduct['uuid'] = state.product.uuid
      state.editProduct['id'] = state.product.id

      state.product.tags = state.product.tags?.filter(
        (product) => product.tag !== payload.payload.tag
      )
      state.editProduct.tags = state.product.tags
    },

    updateProductOption: (state, payload: { payload: IOption }) => {
      const index = state.variants.options?.findIndex(
        (option) => option.localOption === true
      )
      if ((index as number) !== -1) {
        state.variants.options![index as number] = payload.payload
      }
    },
    addProductExistingOptions: (state, payload: { payload: IOption[] }) => {
      state.variants.options = payload.payload
    },
    addProductOption: (state, payload: { payload: { optionId: string } }) => {
      state.variants.options?.push({
        id: payload.payload.optionId,
        localOption: true
      })
    },
    removeProductOption: (
      state,
      payload: {
        payload: {
          optionId: string
        }
      }
    ) => {
      state.variants.options = state.variants.options?.filter(
        (option) => option.id !== payload.payload.optionId
      )
    },
    openProductVariantModal: (
      state,
      payload: { payload: { optionId: string } }
    ) => {
      state.productVariantModal.open = true
      state.productVariantModal.optionId = payload.payload.optionId
    },
    closeProductVariantModal: (state) => {
      state.productVariantModal = initialState.productVariantModal
    },

    setProductAttr: (state, payload: { payload: IAttr[] }) => {
      state.variants.attr = payload.payload
    },
    addProductAttrValue: (state, payload: { payload: IAttrValue }) => {
      state.variants.attrValues?.push(payload.payload)

      state.variants.editAttrVal = true
      state.variants.uuid = state.product.uuid
      state.variants.id = state.product.id
    },
    setProductAttrValues: (
      state,
      payload: { payload: { attrValues: IAttrValue[]; editAttr?: boolean } }
    ) => {
      state.variants.attrValues = payload.payload.attrValues
      state.variants.editAttrVal = payload.payload.editAttr
    },
    removeProductCollectionProduct: (
      state,
      payload: { payload: { collectionProdUUID: string } }
    ) => {
      state.product.collections = state.product.collections?.filter(
        (collection) => collection.uuid !== payload.payload.collectionProdUUID
      )
    },
    addProductCollectionProduct: (state, payload: { payload: ICollection }) => {
      state.product.collections?.push(payload.payload)
    },
    removeProductAttrValue: (
      state,
      payload: { payload: { attrValId: string } }
    ) => {
      state.variants.attrValues = state.variants.attrValues?.filter(
        (attrVal) => attrVal.id !== payload.payload.attrValId
      )

      state.variants.editAttrVal = true
    },
    updateProductVariantField: (state, payload: { payload: IVariant }) => {
      const findIndex = state.variants.editVariants.findIndex(
        (varr) => varr.id === payload.payload.id
      )
      if (findIndex !== -1) {
        state.variants.editVariants[findIndex] = payload.payload
      } else {
        state.variants.editVariants.push(payload.payload)
      }
    },
    productVariantsDefaultValues: (
      state,
      payload: { payload: Partial<IVariants> }
    ) => {
      state.variants = { ...state.variants, ...payload.payload }
      if (state.variants.attrValues?.length === 0) state.variants.options = []
    },
    removeProductEditVariant: (
      state,
      payload: {
        payload: {
          variantId: string
        }
      }
    ) => {
      state.variants.editVariants = state.variants.editVariants.filter(
        (varr) => varr.id !== payload.payload.variantId
      )
    }
  }
})

const { actions, reducer } = productsSlice
export const {
  updateProductField,
  clearProductState,
  addProductImage,
  removeProductImage,
  productDefaultValues,

  addProductOption,
  productVariantsDefaultValues,
  removeProductOption,
  removeProductAttrValue,
  updateProductVariantField,
  addProductAttrValue,
  addProductExistingOptions,
  setProductAttrValues,
  closeProductVariantModal,
  addProductTag,
  removeProductTag,
  openProductVariantModal,
  addProductCollectionProduct,
  removeProductCollectionProduct,
  updateProductOption,
  setProductAttr,
  removeProductEditVariant,
  deleteProductsProduct,
  setProducts,
  updateProductsProduct
} = actions
export default reducer

//cdni
