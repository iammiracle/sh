import {
  IAttr,
  IAttrValue,
  ICategory,
  ICollection,
  Image,
  IOption,
  Itag,
  IVariant,
  IVariants,
  Product,
  ProductState
} from '../types/product'
import { initialState } from './products.initialState'

/**
 * Operations for update/create pages
 *
 */
export const editorReducers = {
  updateProductField: (
    state: ProductState,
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
  clearProductState: (state: ProductState) => {
    state.editProduct = {}
    state.product = initialState.product
    state.variants = initialState.variants
    state.productVariantModal = initialState.productVariantModal
  },
  productDefaultValues: (
    state: ProductState,
    payload: { payload: Partial<Product> }
  ) => {
    state.product = { ...state.product, ...payload.payload }
  },
  addProductImage: (
    state: ProductState,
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
    state: ProductState,
    payload: {
      payload: string
    }
  ) => {
    state.product.images = state.product.images?.filter(
      (image) => image.uuid !== payload.payload
    )
    if (state.editProduct.images) {
      state.editProduct.images = state.editProduct.images?.filter(
        (img) => img.uuid !== payload.payload
      )
    }
  },
  addProductTag: (
    state: ProductState,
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
    state: ProductState,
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

  updateProductOption: (
    state: ProductState,
    payload: { payload: IOption }
  ) => {
    const index = state.variants.options?.findIndex(
      (option) => option.localOption === true
    )
    if ((index as number) !== -1) {
      state.variants.options![index as number] = payload.payload
    }
  },
  addProductExistingOptions: (
    state: ProductState,
    payload: { payload: IOption[] }
  ) => {
    state.variants.options = payload.payload
  },
  addProductOption: (
    state: ProductState,
    payload: { payload: { optionId: string } }
  ) => {
    state.variants.options?.push({
      id: payload.payload.optionId,
      localOption: true
    })
  },
  removeProductOption: (
    state: ProductState,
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
    state: ProductState,
    payload: { payload: { optionId: string } }
  ) => {
    state.productVariantModal.open = true
    state.productVariantModal.optionId = payload.payload.optionId
  },
  closeProductVariantModal: (state: ProductState) => {
    state.productVariantModal = initialState.productVariantModal
  },

  setProductAttr: (state: ProductState, payload: { payload: IAttr[] }) => {
    state.variants.attr = payload.payload
  },
  addProductAttrValue: (
    state: ProductState,
    payload: { payload: IAttrValue }
  ) => {
    state.variants.attrValues?.push(payload.payload)

    state.variants.editAttrVal = true
    state.variants.uuid = state.product.uuid
    state.variants.id = state.product.id
  },
  setProductAttrValues: (
    state: ProductState,
    payload: { payload: { attrValues: IAttrValue[]; editAttr?: boolean } }
  ) => {
    state.variants.attrValues = payload.payload.attrValues
    state.variants.editAttrVal = payload.payload.editAttr
  },
  removeProductCollectionProduct: (
    state: ProductState,
    payload: { payload: { collectionProdUUID: string } }
  ) => {
    state.product.collections = state.product.collections?.filter(
      (collection) => collection.uuid !== payload.payload.collectionProdUUID
    )
  },
  addProductCollectionProduct: (
    state: ProductState,
    payload: { payload: ICollection }
  ) => {
    state.product.collections?.push(payload.payload)
  },
  removeProductAttrValue: (
    state: ProductState,
    payload: { payload: { attrValId: string } }
  ) => {
    state.variants.attrValues = state.variants.attrValues?.filter(
      (attrVal) => attrVal.id !== payload.payload.attrValId
    )

    state.variants.editAttrVal = true
  },
  updateProductVariantField: (
    state: ProductState,
    payload: { payload: IVariant }
  ) => {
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
    state: ProductState,
    payload: { payload: Partial<IVariants> }
  ) => {
    state.variants = { ...state.variants, ...payload.payload }
    if (state.variants.attrValues?.length === 0) state.variants.options = []
  },
  removeProductEditVariant: (
    state: ProductState,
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
