import Message from '@/components/Common/Message'
import { useDeletecategoryMutation } from '@/graphql/generated/schema'
import { removeCategoryFromCategories } from '@/redux/categories/categories.reducer'
import { useAppDispatch } from '@/redux/hooks/hooks'
import { useEffect } from 'react'

//  DELETE A CATEGORY
export const useDeleteCategory = () => {
  const dispatch = useAppDispatch()
  const [deleteCategory, { loading }] = useDeletecategoryMutation({
    onError: (error) => {
      Message.error(error.message)
    }
  })
  useEffect(() => {
    if (loading) {
      Message.loading('Deleting category!', 'deleteCategoryLoader')
    } else {
      Message.destroy('deleteCategoryLoader')
    }
  }, [loading])

  const handleDeleteFunc = async (uuid: string): Promise<boolean> => {
    const { data } = await deleteCategory({
      variables: {
        uuid
      },
      onCompleted: (data) => {
        if (data.deleteCategory?.errors) {
          Message.error(data.deleteCategory.errors[0]?.messages as string)
        }
        if (data.deleteCategory?.ok) {
          Message.success('Category deleted successfully!')
          dispatch(removeCategoryFromCategories({ categoryUUID: uuid }))
        }
      }
    })
    if (data?.deleteCategory?.ok) {
      return true
    }
    return false
  }
  return { handleDeleteFunc, loading }
}
