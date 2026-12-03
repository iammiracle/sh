/* eslint-disable @next/next/no-img-element -- renders dynamic user-uploaded and blob preview URLs whose dimensions are unknown; sizing is handled with CSS */
import { CloseCircleOutlined } from '@ant-design/icons'

interface ImageViewProps {
  src: string
  name: string
  removeImage: (name:string)=>void
  maxWidth?: boolean
}
const ImageView = ({ src, name, removeImage, maxWidth }: ImageViewProps) => {
  const handleRemove = (url: string, name: string) => {
    if (url.startsWith('blob')) {
      URL.revokeObjectURL(url)
    }
    removeImage(name)
  }

  return (
    <div
      className={`relative group  min-h-[150px] flex items-center  h-full max-h-[200px] min-w-[150px] w-full rounded-[5px] m-1  cm-border p-[1px] 
        ${maxWidth && 'max-w-[150px]'}`}
    >
      <span
        onClick={() => handleRemove(src, name)}
        className="absolute -right-2 -top-2 bg-white hidden  rounded-full color-white hover:cursor-pointer group-hover:inline  "
      >
        <CloseCircleOutlined
          style={{ color: '#F03738', margin: '5px', fontSize: '20px' }}
        />
      </span>
      <img
        src={src}
        alt=""
        className="object-cover w-full h-full max-h-[200px]  rounded-[5px]  "
      />
    </div>
  )
}

export default ImageView
