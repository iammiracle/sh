import Message from '@/components/Common/Message'
import { useCreatecollectionMutation } from '@/graphql/generated/schema'
import { useAppSelector } from '@/redux/hooks/hooks'
import { getImageFileFromURL } from '@/utils/getImage'
import handleImageName from '@/utils/getImageName'
import { useRouter } from 'next/router'
import { useEffect } from 'react'

export const useCreateCollection = () => {
  const values = useAppSelector((state) => state.collections.editCollection)
  const router = useRouter()

  /**
   * Create collection
   */
  const [createCollection, { loading }] = useCreatecollectionMutation({
    onError: (error) => {
      Message.error(error.message)
    },
    onCompleted: (data) => {
      if (data.createCollection?.errors) {
        Message.error(data.createCollection.errors[0]?.messages as string)
      }
      if (data.createCollection?.ok) {
        Message.success('Collection created successfully!')
        values.image &&
          values.image.url.length > 0 &&
          URL.revokeObjectURL(values.image.url)

        router.replace('/collections')
      }
    },
    refetchQueries: ['GETALLCOLLECTIONS']
  })

  useEffect(() => {
    if (loading) {
      Message.loading(
        'creating collection, just a sec!',
        'createCollectionLoader'
      )
    } else {
      Message.destroy('createCollectionLoader')
    }
  }, [loading])

  /**
   * Handle create collection
   */

  const handleCreateFunc = async (): Promise<boolean> => {
    if (!values.name) {
      Message.error('Please fill in the name field')
      return false
    }
    if (!values.description) {
      Message.error('Please fill in the description field')
      return false
    }
    const { data } = await createCollection({
      variables: {
        input: {
          // seoDescription: values.metaDescription,
          // seoTitle: values.pageTitle,
          description: values.description,
          backgroundImageAlt: values.image?.name,
          name: values.name,
          backgroundImage:
            values.image &&
            values.image.url.length > 0 &&
            (await getImageFileFromURL(
              values.image.url,
              handleImageName(values.name, values.image.name)
            )),
          products: []
        }
      }
    })

    if (data?.createCollection?.ok) {
      return true
    }
    return false
  }

  return { loading, handleCreateFunc }
}
