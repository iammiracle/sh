import { ActionCreatorWithPayload } from '@reduxjs/toolkit'
import React, { useEffect } from 'react'
import ImageView from '../../../Product/Images/View'
import { useAppDispatch } from '@/redux/hooks/hooks'
import { useDeleteproductmediaMutation } from '@/graphql/generated/schema'
import Message from '@/components/Common/Message'

interface ImageViewContainerProps {
  src: string
  name: string
  localImage?: boolean
  variantId: string
  uuid: string
  removeLocalImage: ActionCreatorWithPayload<
    {
      variantId: string
    },
    string
  >
}
const VariantImageViewContainer = ({
  src,
  name,
  localImage,
  uuid,
  removeLocalImage,
  variantId
}: ImageViewContainerProps) => {
  /**
   * Delete product images
   */

  const dispatch = useAppDispatch()

  const [, deleteProductMediaStatus] =
    useDeleteproductmediaMutation({
      onError: (error) => {
        Message.error(error.message)
      }
    })

  useEffect(() => {
    if (deleteProductMediaStatus.loading) {
      Message.loading('Deleting image', 'deleteProductMediaLoader')
    } else {
      Message.destroy('deleteProductMediaLoader')
    }
  }, [deleteProductMediaStatus.loading])

  const handleRemove = (url: string) => {
    if (url.startsWith('blob')) {
      URL.revokeObjectURL(url)
    }

    /**
     * Check if image is local else make a network delete request
     */
    if (localImage) {
      dispatch(removeLocalImage({ variantId }))
      
    }
    // Perform a network call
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

export default VariantImageViewContainer
