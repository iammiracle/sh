import { useFetchCategories } from '@/hooks/categories/list'
import { useDeleteCategory } from '@/hooks/categories/list/delete'
import { useAppSelector } from '@/redux/hooks/hooks'
import React, { useEffect } from 'react'
import Categories from '../List'

const CategoriesListContainer = () => {
  // Fetch categories
  const categories = useAppSelector((state) => state.categories.categories)
  const { handleFetchCategoriesFunc } = useFetchCategories()
  const categoryCount = Object.keys(categories).length
  useEffect(() => {
    if (categoryCount === 0) {
      handleFetchCategoriesFunc()
    }
  }, [categoryCount, handleFetchCategoriesFunc])

  // Delete category
  const { handleDeleteFunc } = useDeleteCategory()

  return (
    <Categories
      handleDelete={handleDeleteFunc}
      categories={Object.values(categories).map((cat) => ({
        image: cat.imageUrl,
        name: cat.name,
        products: cat.products,
        subcategories: cat.subCategories,
        uuid: cat.uuid
      }))}
    />
  )
}

export default CategoriesListContainer
