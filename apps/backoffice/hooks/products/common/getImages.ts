import { Image } from '@/redux/types/product'
import { getImageFileFromURL } from '@/utils/getImage'

export const getImages = async (images: Image[] | undefined) => {
  if (!images) {
    return []
  }
  const files: File[] = []

  let index = 0
  while (images?.length > index) {
    files.push(
      await getImageFileFromURL(
        images[index].url,
        images[index].name,
        undefined,
     
      )
    )
    index++
  }

  return files
}
