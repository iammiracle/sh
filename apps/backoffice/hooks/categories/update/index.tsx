import Message from '@/components/Common/Message'
import { useUpdatecategoryMutation } from '@/graphql/generated/schema'
import { updateCategoryInCategories } from '@/redux/categories/categories.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { getImageFileFromURL } from '@/utils/getImage'
import handleImageName from '@/utils/getImageName'
import { useRouter } from 'next/router'
import { useEffect } from 'react'

export const useUpdateCategory = () => {
  const values = useAppSelector((state) => state.categories.editCategory)
  const router = useRouter()
  const dispatch = useAppDispatch()
  const categories = useAppSelector((state) => state.categories.categories)
  const collection = useAppSelector((state) => state.categories.category)

  const [updateCategory, { loading }] = useUpdatecategoryMutation({
    onCompleted: () => {
      Message.success('Category updated successfully!')
      //  Invalidate IMAGEURL

      if (values.imageList && values.imageList.url.length > 0) {
        URL.revokeObjectURL(values.imageList.url)
      }
      router.replace('/categories')
    },
    onError: (error) => {
      Message.error(error.message)
    },
    refetchQueries: ['GETALLCATEGORIES']
  })

  useEffect(() => {
    if (loading) {
      Message.loading('updating the category', 'updateCategoryLoader')
    } else {
      Message.destroy('updateCategoryLoader')
    }
  }, [loading])

  /**
   *
   */
  const handleUpdateCategoryFunc = async () => {
    const { data } = await updateCategory({
      variables: {
        uuid: values.uuid as string,
        input: {
          seoDescription: values.metaDescription,
          seoTitle: values.pageTitle,
          description: values.description,
          imageAlt: values.name,
          name: values.name,
          parent: values.parentCategory,
          image:
            values.imageList &&
            values.imageList.url.length > 0 &&
            (await getImageFileFromURL(
              values.imageList.url,
              handleImageName(
                (values.name as string) || (collection.name as string),
                values.imageList.name
              )
            ))
        }
      }
    })

    if (data?.updateCategory?.ok) {
      // Update category in redux

      if (
        data.updateCategory?.errors &&
        data.updateCategory?.errors?.length > 0
      ) {
        Message.error(data.updateCategory.errors[0]?.messages as string)
        return
      }
      if (data.updateCategory?.ok) {
        if (values.imageList && values.imageList.url.length > 0) {
          URL.revokeObjectURL(values.imageList.url)
        }

        router.replace('/categories')

        if (Object.keys(categories).length > 0) {
          dispatch(
            updateCategoryInCategories({
              category: {
                id: data.updateCategory.category?.id || '',
                imageUrl:
                  data.updateCategory.category?.imagekitUrl ||
                  collection.imageList?.url ||
                  '',
                name: values?.name || collection.name || '',
                products: data.updateCategory.category?.productSet.length || 0,
                subCategories:
                  data.updateCategory.category?.children.length || 0,
                uuid: data.updateCategory.category?.uuid
              }
            })
          )
        }
      }

      return true
    }
    return false
  }

  return { handleUpdateCategoryFunc, loading }
}
