import { createSlice } from '@reduxjs/toolkit'

interface Image {
  url: string
  name: string
}

interface ICollectionProduct {
  uuid: string
  collectionProductUuid?: string
  status: 'saved' | 'unsaved'
}

interface CollectionProducts {
  createProducts: ICollectionProduct[]
  deleteProducts: ICollectionProduct[]
  collectionProducts: ICollectionProduct[]
}

type Collection = {
  id?: string
  uuid?: string
  name?: string
  description?: string
  image?: Image
} & { [key: string | number]: unknown }

interface CollectionState {
  collectionProducts: CollectionProducts
  editCollection: Collection
  collection: Collection
  collectionProductModal: {
    open: boolean
    collectionId: string
  }
}

const initialState: CollectionState = {
  editCollection: {},
  collectionProducts: {
    createProducts: [],
    deleteProducts: [],
    collectionProducts: []
  },
  collectionProductModal: {
    collectionId: '',
    open: false
  },
  collection: {
    id: '',
    uuid: '',
    description: '',
    name: '',
    image: {
      url: '',
      name: ''
    }
  }
}

const CollectionsSlice = createSlice({
  name: 'collections',
  initialState,
  reducers: {
    updateCollectionField: (
      state,
      payload: {
        payload: { value: string | number | string[]; fieldName: string }
        type: string
      }
    ) => {
      state.editCollection[payload.payload.fieldName] = payload.payload.value
      state.collection[payload.payload.fieldName] = payload.payload.value
      state.editCollection['id'] = state.collection.id
      state.editCollection['uuid'] = state.collection.uuid
    },

    clearCollectionState: (state) => {
      state.collection = initialState.collection
      state.editCollection = {}
    },

    setCollectiondefaultValues: (state, payload) => {
      state.collection = payload.payload
    },
    addCollectionImage: (state, payload: { payload: Image }) => {
      state.editCollection['id'] = state.collection.id
      state.editCollection['uuid'] = state.collection.uuid

      state.editCollection.image = payload.payload
      state.collection.image = payload.payload
    },
    removeCollectionImage: (state) => {
      state.editCollection.image = { name: '', url: '' }
      state.editCollection['id'] = state.collection.id
      state.editCollection['uuid'] = state.collection.uuid
      state.collection.image = { name: '', url: '' }
    },
    openCollectionProductModal: (
      state,
      payload: { payload: { collectionId: string } }
    ) => {
      state.collectionProductModal = {
        open: true,
        collectionId: payload.payload?.collectionId || ''
      }
    },
    closeCollectionProductModal: (state) => {
      state.collectionProductModal = {
        open: false,
        collectionId: ''
      }
    },
    createCollectionProduct: (
      state,
      payload: { payload: ICollectionProduct }
    ) => {
      state.collectionProducts.createProducts.push(payload.payload)
      state.collectionProducts.collectionProducts.push(payload.payload)
    },
    deleteCollectionProduct: (
      state,
      payload: { payload: ICollectionProduct }
    ) => {
      if (payload.payload.status === 'unsaved') {
        state.collectionProducts.createProducts =
          state.collectionProducts.createProducts.filter(
            (prod) => prod.uuid !== payload.payload.uuid
          )
        state.collectionProducts.collectionProducts =
          state.collectionProducts.collectionProducts.filter(
            (prod) => prod.uuid !== payload.payload.uuid
          )
        return
      }
      state.collectionProducts.collectionProducts =
        state.collectionProducts.collectionProducts.filter(
          (prod) => prod.uuid !== payload.payload.uuid
        )
      state.collectionProducts.deleteProducts.push(payload.payload)
    },
    setCollectionProducts: (
      state,
      payload: { payload: ICollectionProduct[] }
    ) => {
      state.collectionProducts.collectionProducts = payload.payload
    },
    addCollectionMultipleProducts: (
      state,
      payload: { payload: { values: ICollectionProduct[]; all: boolean } }
    ) => {
      if (payload.payload.all) {
        state.collectionProducts.createProducts = payload.payload.values
      } else {
        state.collectionProducts.createProducts = [
          ...state.collectionProducts.createProducts,
          ...payload.payload.values
        ]
      }
    },
    collectionRemoveFromCreateCollectionProductArray: (
      state,
      payload: { payload: string }
    ) => {
      state.collectionProducts.createProducts =
        state.collectionProducts.createProducts.filter(
          (cprod) => cprod.uuid !== payload.payload
        )
    },
    collectionRemoveFromDeleteCollectionProductArray: (
      state,
      payload: { payload: string }
    ) => {
      state.collectionProducts.deleteProducts =
        state.collectionProducts.deleteProducts.filter(
          (cprod) => cprod.uuid !== payload.payload
        )
    }
  }
})
const { actions, reducer } = CollectionsSlice
export const {
  updateCollectionField,
  clearCollectionState,
  addCollectionImage,
  removeCollectionImage,
  setCollectiondefaultValues,
  closeCollectionProductModal,
  openCollectionProductModal,
  createCollectionProduct,
  deleteCollectionProduct,
  addCollectionMultipleProducts,
  setCollectionProducts,
  collectionRemoveFromDeleteCollectionProductArray,
  collectionRemoveFromCreateCollectionProductArray
} = actions
export default reducer
