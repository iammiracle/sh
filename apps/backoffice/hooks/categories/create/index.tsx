import Message from '@/components/Common/Message'
import { useCreatecategoryMutation } from '@/graphql/generated/schema'
import { updateCategoryInCategories } from '@/redux/categories/categories.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { getImageFileFromURL } from '@/utils/getImage'
import handleImageName from '@/utils/getImageName'
import { useRouter } from 'next/router'
import { useEffect } from 'react'

export const useCreateCategory = () => {
  const categories = useAppSelector((state) => state.categories.categories)
  const values = useAppSelector((state) => state.categories.editCategory)
  const dispatch = useAppDispatch()
  const router = useRouter()

  /**
   * Create category
   */
  const [createCategory, { loading, data }] = useCreatecategoryMutation({
    onError: (error) => {
      Message.error(error.message)
    }
  })

  useEffect(() => {
    if (loading) {
      Message.loading('creating category, just a sec!', 'createCategoryLoader')
    } else {
      Message.destroy('createCategoryLoader')
    }
  }, [loading])

  /**
   * Handle create
   */

  const handleCreateCategoryFunc = async () => {
    //  Check if required fields are present
    if (!values.name) {
      Message.error('Name is required!')
      return
    }
    if (!values.description) {
      Message.error('Description is required!')
      return
    }

    await createCategory({
      variables: {
        input: {
          seoDescription: values.metaDescription,
          seoTitle: values.pageTitle,
          description: values.description,
          imageAlt: values.name,
          name: values.name,
          parent: values.parentCategory,
          image:
            (values.imageList &&
              values.imageList.url.length > 0 &&
              (await getImageFileFromURL(
                values.imageList.url,
                handleImageName(values.name, values.imageList.name)
              ))) ||
            null
        }
      },
      onCompleted: (data) => {
        if (
          data.createCategory?.errors &&
          data.createCategory?.errors?.length > 0
        ) {
          Message.error(data.createCategory.errors[0]?.messages as string)
          return
        }
        if (data.createCategory?.ok) {
          if (values.imageList && values.imageList.url.length > 0) {
            URL.revokeObjectURL(values.imageList.url)
          }

          router.replace('/categories')

          if (Object.keys(categories).length > 0) {
            dispatch(
              updateCategoryInCategories({
                category: {
                  id: data.createCategory.category?.id || '',
                  imageUrl: data.createCategory.category?.imagekitUrl || '',
                  name: values.name || '',
                  products:
                    data.createCategory.category?.productSet.length || 0,
                  subCategories:
                    data.createCategory.category?.children.length || 0,
                  uuid: data.createCategory.category?.uuid
                }
              })
            )
          }
        }
      }
    })
  }

  return { handleCreateCategoryFunc, loading, data }
}
