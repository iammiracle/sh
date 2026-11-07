import React, { useState } from 'react'
import { LoadingOutlined } from '@ant-design/icons'
import { Upload } from 'antd'
import Image from 'next/image'
import { useAppDispatch } from '@/redux/hooks/hooks'
import { ActionCreatorWithPayload } from '@reduxjs/toolkit'
import Message from '@/components/Common/Message'
import { Image as ImageProps } from '@/redux/types/product'

interface ImageUploadProps {
  addImage: ActionCreatorWithPayload<ImageProps, string>
  small?: boolean
  variantId?: string
}
/**
 *
 * This component utilises antd to get image and preview images.
 * Require the three props above, image, addImage, removeImage.
 * When an image is uploaded, a window URL is created and it maps to the file blob.
 * The Url is stored in redux to be utilised in any other components.
 * After utilisation, PLEASE revoke the URL to prevent memory Leaks.
 *
 */
const ImageUpload = ({ addImage, small, variantId }: ImageUploadProps) => {
  const dispatch = useAppDispatch()
  const [loading] = useState(false)

  const beforeUpload = async (file: File) => {
    const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png'

    if (!isJpgOrPng) {
      Message.error('You can only upload JPG/PNG file!')
    }

    const isLt2M = file.size / 1024 / 1024 < 2

    if (!isLt2M) {
      Message.error('Image must smaller than 2MB!')
    }

    if (!(isJpgOrPng && isLt2M)) {
      return Upload.LIST_IGNORE
    }
    const dataUrl = URL.createObjectURL(file)

    dispatch(
      addImage({
        url: dataUrl,
        name: file.name,
        uuid: Date.now().toString(),
        localImage: true,
        variantId
      })
    )
    return true
  }

  const uploadButton = (
    <div
      className={
        'h-[200px] w-full  flex justify-center items-center flex-col ' +
        `${small && 'h-full'}`
      }
    >
      {loading ? (
        <LoadingOutlined />
      ) : (
        <Image
          alt="Upload"
          src="/store/static-assets/icons/media.png"
          height={25}
          width={25}
          style={{ objectFit: 'contain' }}
        />
      )}
      <div className="mt-0 ">
        <p
          className="text-secondary w-[90%] mx-auto inline-block"
          style={{
            fontSize: '11px'
          }}
        >
          Drop your image here, or
          <span className="text-primary-blue_dark_1 block cursor-pointer">
            Click to upload
          </span>
        </p>
      </div>
    </div>
  )

  return (
    <div
      className={
        'image__uploader  max-h-[200px] min-w-[150px] w-[47%] ' +
        `${small && 'h-[120px]  w-[120px] min-w-[120px]'}`
      }
    >
      <div className="  my-1 w-full ">
        <Upload
          name="media"
          listType="picture-card"
          className="image__uploader__card"
          multiple={true}
          fileList={[]}
          accept="image/*"
          beforeUpload={beforeUpload}
        >
          {uploadButton}
        </Upload>
      </div>
    </div>
  )
}

export default ImageUpload
