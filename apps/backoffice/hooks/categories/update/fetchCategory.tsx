import Message from '@/components/Common/Message'
import { useGetcategorybyuuidLazyQuery } from '@/graphql/generated/schema'
import { categoryDefaultValues } from '@/redux/categories/categories.reducer'
import { useAppDispatch } from '@/redux/hooks/hooks'
import { useRouter } from 'next/router'
import { useEffect } from 'react'

export const useFetchCategoryByUUID = () => {
  /**
   * Fetching category data.
   */
  const dispatch = useAppDispatch()
  const router = useRouter()
  const [getCategoryByUUID, { loading, data }] = useGetcategorybyuuidLazyQuery({
    onCompleted: (data) => {
      dispatch(
        categoryDefaultValues({
          imageList: data.getCategory?.imagekitUrl
            ? {
                name: data.getCategory.imagekitUrl,

                url: data.getCategory?.imagekitUrl
              }
            : {
                name: '',
                url: ''
              },
          name: data.getCategory?.name,
          uuid: data.getCategory?.uuid,
          description: data.getCategory?.description || '',
          metaDescription: data.getCategory?.seoDescription || '',
          pageTitle: data.getCategory?.seoTitle || '',
          parentCategory: data.getCategory?.parent?.id || ''
        })
      )
    },
    onError: (error) => {
      Message.error(error.message)
    },
    fetchPolicy: 'cache-and-network'
  })

  useEffect(() => {
    if (router.query.uuid as string) {
      getCategoryByUUID({
        variables: {
          uuid: router.query.uuid as string
        }
      })
    }
  }, [router.query, getCategoryByUUID])
  useEffect(() => {
    if (loading) {
      Message.loading('Fetching category info!', 'getCategoryByIdLoader')
    } else {
      Message.destroy('getCategoryByIdLoader')
    }
  }, [loading])

  return { data, loading }
}
