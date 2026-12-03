/* eslint-disable @next/next/no-img-element -- renders dynamic product image URLs whose dimensions are unknown; sizing is handled with CSS */
import { CloseCircleOutlined } from '@ant-design/icons'

interface ImageViewProps {
  src: string
  name: string
  localImage?: boolean
  uuid: string

  handleDelete: (url: string, uuid: string) => void
}
const ImageView = ({ src, uuid, handleDelete }: ImageViewProps) => {
  return (
    <div
      className={
        'min-w-[150px] w-[47%] max-w-[47%] flex items-center justify-center  relative group min-h-[150px]  max-h-[200px] h-[200px] min-w-[150px] rounded-[5px] m-1  cm-border p-[1px]'
      }
    >
      <span
        onClick={() => handleDelete(src, uuid)}
        className="absolute -right-2 -top-2 bg-white hidden  rounded-full color-white hover:cursor-pointer group-hover:inline  "
      >
        <CloseCircleOutlined
          style={{ color: '#F03738', margin: '5px', fontSize: '20px' }}
        />
      </span>
      <img
        src={src}
        alt=""
        className="object-cover w-full  h-full max-h-[200px]  rounded-[5px]  "
      />
    </div>
  )
}

export default ImageView
