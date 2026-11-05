import ImageUpload from '@/components/Common/ImageUpload'
import ImageView from '@/components/Common/ImageView'
import {
  addCategoryImage,
  removeCategoryImage
} from '@/redux/categories/categories.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { Image } from '@/redux/types/common'

const Media = () => {
  const { imageList } = useAppSelector((state) => state.categories.category)

  const dispatch = useAppDispatch()
  const removeImage = (name: string) => {
    dispatch(removeCategoryImage(name))
  }
  const addImage = (image: Image) => {
    dispatch(addCategoryImage(image))
  }

  return (
    <div className="edit__category__media cm-border">
      <div className="mt-0">
        <div className="edit__category__media__image w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <span className="w-full">
            <ImageUpload
              images={imageList && imageList.url.length > 0 ? [imageList] : []}
              maxCount={1}
              addImage={addImage}
            />
          </span>

          {imageList && imageList.url.length > 0 && (
            <span className="w-full ">
              <ImageView
                removeImage={removeImage}
                name={imageList.name}
                src={imageList.url}
              />
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default Media
