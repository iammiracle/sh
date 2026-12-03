import {
  IAllProduct,
  IProducts,
  ProductState
} from '../types/product'

/**
 *
 * OPERATIONS FOR ALL PRODUCTS PAGE
 */
export const catalogReducers = {
  setProducts: (state: ProductState, payload: { payload: { products: IProducts } }) => {
    state.products = payload.payload.products
  },
  deleteProductsProduct: (
    state: ProductState,
    payload: { payload: { productUUID: string } }
  ) => {
    delete state.products[payload.payload.productUUID]
  },

  updateProductsProduct: (
    state: ProductState,
    payload: { payload: { product: IAllProduct } }
  ) => {
    console.log(payload.payload.product)
    state.products[payload.payload.product.uuid] = payload.payload.product
  }
}
