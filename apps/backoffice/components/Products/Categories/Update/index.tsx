import { useUpdateCategory } from '@/hooks/categories/update'
import { useFetchCategoryByUUID } from '@/hooks/categories/update/fetchCategory'
import { clearCategoryState } from '@/redux/categories/categories.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import React, { useEffect } from 'react'
import Category from '../Category'

const UpdateContainer = () => {
  const values = useAppSelector((state) => state.categories.editCategory)
  const dispatch = useAppDispatch()

  /**
   *Clear category state on page load.
   */
  useEffect(() => {
    dispatch(clearCategoryState())
  }, [dispatch])

  /**
   * Fetch category
   */

  const getCategory = useFetchCategoryByUUID()

  /**
   * Update Category
   */
  const { loading, handleUpdateCategoryFunc } = useUpdateCategory()

  return (
    <Category
      buttonName="Update"
      handleSave={handleUpdateCategoryFunc}
      loading={
        getCategory.loading || loading || Object.keys(values).length === 0
      }
      categoryData={getCategory.data}
    />
  )
}

export default UpdateContainer
