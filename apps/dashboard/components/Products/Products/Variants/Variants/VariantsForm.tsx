import { useAppDispatch } from '@/redux/hooks/hooks'
import { closeProductVariantModal } from '@/redux/products/products.reducer'
import { Spin } from 'antd'
import React from 'react'
import VariantField from './VariantField'

interface VariantsFormProps {
  variants: {
    id: string
    image: string
    extraPrice: number
    name: string
  }[]
  loading: boolean
  saveLoading: boolean
  handleSave: () => void
}

const VariantsForm = ({
  loading,
  variants,
  handleSave,
  saveLoading
}: VariantsFormProps) => {
  const dispatch = useAppDispatch()
  const handleClose = () => {
    dispatch(closeProductVariantModal())
  }

  return (
    <div className="flex flex-col justify-between h-full products__variants__form">
      {loading && (
        <span className="w-full h-full gap-3 flex flex-col items-center justify-center">
          <Spin />
          <span>Fetching variants...</span>
        </span>
      )}
      <div className="w-full flex flex-col">
        {variants.map((variant, index) => (
          <VariantField key={index} variant={variant} />
        ))}
      </div>
      {!loading && (
        <div className="flex ">
          <div className="flex mt-7 justify-between w-full">
            <span className="w-full">
              <button
                disabled={saveLoading}
                onClick={handleSave}
                className="rounded-md bg-primary-blue_dark_2 text-white w-full mr-5 p-3 h-[47px] "
              >
                Save
              </button>
            </span>
            <button
              disabled={saveLoading}
              onClick={handleClose}
              className="rounded-md bg-primary-blue_dark_2 text-white w-full ml-5 p-3 h-[47px] "
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default VariantsForm
