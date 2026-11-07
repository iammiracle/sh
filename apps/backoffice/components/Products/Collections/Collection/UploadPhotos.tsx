import ImageUpload from '@/components/Common/ImageUpload'
import ImageView from '@/components/Common/ImageView'
import {
  addCollectionImage,
  removeCollectionImage
} from '@/redux/collections/collections.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { Image } from '@/redux/types/common'

const UploadPhotos = () => {
  const image = useAppSelector((state) => state.collections.collection.image)
  const dispatch = useAppDispatch()
  const removeImage = () => {
    dispatch(removeCollectionImage())
  }
  const addImage = (image: Image) => {
    dispatch(addCollectionImage(image))
  }
  return (
    <div className="collections__photos cm-border">
      <h3 className="collections__photos__heading">Background Image</h3>

      {/* <div className="mt-7"> */}
      <div>
        <div className="collections__photos__upload pt-7 ">
          <ImageUpload
            addImage={addImage}
            images={image && image.url.length > 0 ? [image] : []}
            maxCount={1}
          />
          {image && image.url.length > 0 && (
            <ImageView
              removeImage={removeImage}
              name={image.name}
              src={image.url}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default UploadPhotos
