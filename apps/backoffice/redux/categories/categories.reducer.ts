import { createSlice } from '@reduxjs/toolkit'
import {
  ICategories,
  ICategoriesCategory,
  ICategory,
  IImage
} from '../types/category'

interface CategoryState {
  editCategory: ICategory
  category: ICategory
  categories: ICategories
}

const initialState: CategoryState = {
  editCategory: {},
  category: {
    id: '',
    uuid: '',
    name: '',
    description: '',
    src: '',
    pageTitle: '',
    metaDescription: '',
    metaDataList: [],
    imageList: {
      name: '',

      url: ''
    },
    parentCategory: ''
  },
  categories: {}
}
const CategorysSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    updateCategoryField: (
      state,
      payload: {
        payload: { value: string | number | string[]; fieldName: string }
        type: string
      }
    ) => {
      state.editCategory[payload.payload.fieldName] = payload.payload.value
      state.category[payload.payload.fieldName] = payload.payload.value
      state.editCategory['uuid'] = state.category.uuid
    },

    clearCategoryState: (state) => {
      state.category = initialState.category
      state.editCategory = {}
    },

    categoryDefaultValues: (
      state,
      payload: { payload: Partial<ICategory> }
    ) => {
      state.category = payload.payload
    },
    addCategoryImage: (state, payload: { payload: IImage }) => {
      state.editCategory['id'] = state.category.id
      state.editCategory['uuid'] = state.category.uuid

      state.editCategory.imageList = payload.payload
      state.category.imageList = payload.payload
    },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- payload is unused but its type keeps removeCategoryImage(name) a string-payload action creator
    removeCategoryImage: (state, payload: { payload: string }) => {
      state.editCategory['id'] = state.category.id
      state.editCategory['uuid'] = state.category.uuid
      state.editCategory.imageList = { name: '', url: '' }
      state.category.imageList = { name: '', url: '' }
    },
    setCategories: (
      state,
      payload: { payload: { categories: ICategories } }
    ) => {
      state.categories = payload.payload.categories
    },
    updateCategoryInCategories: (
      state,
      payload: { payload: { category: ICategoriesCategory } }
    ) => {
      state.categories[payload.payload.category.uuid] = payload.payload.category
    },
    removeCategoryFromCategories: (
      state,
      payload: { payload: { categoryUUID: string } }
    ) => {
      delete state.categories[payload.payload.categoryUUID]
    }
  }
})

const { actions, reducer } = CategorysSlice
export const {
  updateCategoryField,
  addCategoryImage,
  removeCategoryImage,
  categoryDefaultValues,
  clearCategoryState,
  setCategories,
  updateCategoryInCategories,
  removeCategoryFromCategories
} = actions
export default reducer
