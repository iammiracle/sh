import { useCreateCategory } from '@/hooks/categories/create'
import { clearCategoryState } from '@/redux/categories/categories.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { useEffect } from 'react'
import Category from '../Category'

const CreateContainer = () => {
  /**
   *Clear category state on page load.
   */
  const dispatch = useAppDispatch()
  useEffect(() => {
    dispatch(clearCategoryState())
  }, [dispatch])

  // create category
  const values = useAppSelector((state) => state.categories.editCategory)

  const { handleCreateCategoryFunc, loading } = useCreateCategory()

  return (
    <Category
      handleSave={handleCreateCategoryFunc}
      loading={loading || Object.keys(values).length === 0}
    />
  )
}

export default CreateContainer
