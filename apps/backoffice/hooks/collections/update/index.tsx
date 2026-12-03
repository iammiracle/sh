import Message from '@/components/Common/Message'
import { useUpdatecollectionMutation } from '@/graphql/generated/schema'
import { setCollectiondefaultValues } from '@/redux/collections/collections.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { getImageFileFromURL } from '@/utils/getImage'
import handleImageName from '@/utils/getImageName'
import { useRouter } from 'next/router'
import { useEffect } from 'react'
import { useFetchCollectionByUuid } from '../common'

export const useUpdateCollection = () => {
  const values = useAppSelector((state) => state.collections.editCollection)
  const collection = useAppSelector((state) => state.collections.collection)
  const router = useRouter()
  /**
   * Update collection
   */
  const [updateCollection, { loading, data }] = useUpdatecollectionMutation({
    onError: (error) => {
      Message.error(error.message)
    },
    onCompleted: (data) => {
      if (data.updateCollection?.errors) {
        Message.error(data.updateCollection.errors[0]?.messages as string)
      }
      if (data.updateCollection?.ok) {
        Message.success('Collection updated successfully!')
        if (values.image && values.image.url.length > 0) {
          URL.revokeObjectURL(values.image.url)
        }

        router.replace('/collections')
      }
    },
    refetchQueries: ['GETALLCOLLECTIONS']
  })

  const handleUpdateCollectionFunc = async (): Promise<boolean> => {
    const { data } = await updateCollection({
      variables: {
        uuid: values.uuid as string,
        input: {
          // seoDescription: values.metaDescription,
          // seoTitle: values.pageTitle,
          description: values.description,
          backgroundImageAlt: values.image?.name,
          name: values.name || collection.name!,
          backgroundImage:
            (values.image &&
              values.image.url.length > 0 &&
              (await getImageFileFromURL(
                values.image.url,
                handleImageName(
                  (values.name as string) || (collection.name as string),
                  values.image.name
                )
              ))) ||
            (values.image && values.image.url.length === 0 && null)
        }
      }
    })

    if (data?.updateCollection?.ok) {
      return true
    }

    return false
  }

  return { handleUpdateCollectionFunc, data, loading }
}

export const useFetchCollection = () => {
  const { handleFetchFunc, data, loading } = useFetchCollectionByUuid()
  const dispatch = useAppDispatch()
  const router = useRouter()

  useEffect(() => {
    if (router.query.uuid as string) {
      handleFetchFunc(router.query.uuid as string)
    }
  }, [router.query, handleFetchFunc])

  useEffect(() => {
    if (data) {
      dispatch(
        setCollectiondefaultValues({
          image: data.getCollection?.imagekitUrl
            ? {
                name: data.getCollection?.imagekitUrl,

                url: data.getCollection?.imagekitUrl
              }
            : {
                name: '',
                url: ''
              },
          name: data.getCollection?.name,
          id: data.getCollection?.id,
          uuid: data.getCollection?.uuid,
          description: data.getCollection?.description
          // metaDescription: data.getCollection?.seoDescription || '',
          // pageTitle: data.getCollection?.seoTitle || ''
        })
      )
    }
  }, [data, dispatch])

  return { loading }
}
