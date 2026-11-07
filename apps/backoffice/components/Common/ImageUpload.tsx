import React, { useState } from 'react'
import { LoadingOutlined } from '@ant-design/icons'
import { Upload } from 'antd'
import Image from 'next/image'
import Message from './Message'

// ActionCreatorWithPayload<ImageProps, string>
// An image should have these props inorder to adhere to antd.
interface ImageProps {
  url: string
  name: string
}

interface ImageUploadProps {
  images: ImageProps[]
  addImage: (image: ImageProps) => void
  maxCount: number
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
const ImageUpload = ({ images, addImage, maxCount }: ImageUploadProps) => {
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

    addImage!({ url: dataUrl, name: file.name })
    return true
  }

  const uploadButton = (
    <div
      className={'h-[200px] w-full flex justify-center items-center flex-col '}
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
    <div className={'image__uploader   max-h-[200px] min-w-[150px] w-full'}>
      <div className="my-1 w-full">
        {images.length < maxCount && (
          <Upload
            name="media"
            listType="picture-card"
            className="image__uploader__card"
            multiple={true}
            fileList={[]}
            maxCount={maxCount}
            accept="image/*"
            beforeUpload={beforeUpload}
          >
            {uploadButton}
          </Upload>
        )}
      </div>
    </div>
  )
}

export default ImageUpload
