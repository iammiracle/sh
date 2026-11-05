import { ActionCreatorWithPayload } from '@reduxjs/toolkit'
import React, { useEffect } from 'react'
import ImageView from '../../Product/Images/View'
import { useAppDispatch } from '@/redux/hooks/hooks'
import { useDeleteproductmediaMutation } from '@/graphql/generated/schema'
import Message from '@/components/Common/Message'

interface ImageViewContainerProps {
  src: string
  name: string
  localImage?: boolean

  uuid: string
  removeLocalImage: ActionCreatorWithPayload<string, string>
}
const ImageViewContainer = ({
  src,
  name,
  localImage,
  uuid,
  removeLocalImage
}: ImageViewContainerProps) => {
  /**
   * Delete product images
   */

  const dispatch = useAppDispatch()

  const [deleteProductMedia, deleteProductMediaStatus] =
    useDeleteproductmediaMutation({
      onError: (error) => {
        Message.error(error.message)
      },
      onCompleted: () => {
        Message.destroy('deleteProductMediaLoader')
      }
    })

  useEffect(() => {
    if (deleteProductMediaStatus.loading) {
      Message.loading('Deleting image', 'deleteProductMediaLoader')
    } else {
      Message.destroy('deleteProductMediaLoader')
    }
  }, [deleteProductMediaStatus.loading])

  const handleRemove = (url: string, uuid: string) => {
    if (url.startsWith('blob')) {
      URL.revokeObjectURL(url)
    }

    /**
     * Check if image is local else make a network delete request
     */
    if (localImage) {
      dispatch(removeLocalImage(uuid))
      return
    }
    // Perform a network call
    deleteProductMedia({
      variables: {
        uuid
      },

      onCompleted: ({ deleteProductMedia }) => {
        if (deleteProductMedia?.errors) {
          Message.error(deleteProductMedia.errors[0]?.messages as string)
        }
        if (deleteProductMedia?.ok) {
          dispatch(removeLocalImage(uuid))
        }
      }
    })
  }
  return (
    <ImageView
      name={name}
      src={src}
      uuid={uuid}
      localImage={localImage}
      handleDelete={handleRemove}
    />
  )
}

export default ImageViewContainer
