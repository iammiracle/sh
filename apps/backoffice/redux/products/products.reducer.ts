import { createSlice } from '@reduxjs/toolkit'
import { initialState } from './products.initialState'
import { catalogReducers } from './products.catalog.reducers'
import { editorReducers } from './products.editor.reducers'

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    ...catalogReducers,
    ...editorReducers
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
