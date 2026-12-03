import Message from '@/components/Common/Message'
import { useGetallcategoriesLazyQuery } from '@/graphql/generated/schema'
import { setCategories } from '@/redux/categories/categories.reducer'
import { useAppDispatch } from '@/redux/hooks/hooks'
import { ICategories } from '@/redux/types/category'
import { useCallback, useEffect } from 'react'

export const useFetchCategories = () => {
  //  Fetch all cateories
  const dispatch = useAppDispatch()
  const [fetchCategories, { loading, data }] = useGetallcategoriesLazyQuery({
    fetchPolicy: 'cache-and-network',
    pollInterval: 1000 * 60 * 20,
    onCompleted: ({ allCategories }) => {
      if (allCategories) {
        const categories: ICategories = {}
        allCategories?.map(
          (category) =>
            (categories[category.uuid as string] = {
              uuid: category.uuid,
              name: category.name,
              imageUrl: category.imagekitUrl as string,
              subCategories: category.children.length,
              products: category.productSet.length,
              id: category.id
            })
        )

        dispatch(setCategories({ categories }))
      }
    }
  })

  useEffect(() => {
    if (loading) {
      Message.loading('Fetching categories!', 'getCategoriesLoader')
    } else {
      Message.destroy('getCategoriesLoader')
    }
  }, [loading])

  const handleFetchCategoriesFunc = useCallback(async (): Promise<boolean> => {
    const { data } = await fetchCategories()

    if (data?.allCategories) {
      return true
    }
    return false
  }, [fetchCategories])
  return { handleFetchCategoriesFunc, loading, data }
}
