import TextInput from '@/components/Common/TextInput'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { updateProductVariantField } from '@/redux/products/products.reducer'
import React, { useEffect, useState } from 'react'

interface IVariant {
  id: string
  image: string
  extraPrice: number
  name: string
  quantity?: number
}

interface VariantFieldProps {
  variant: IVariant
}

const VariantField = ({ variant }: VariantFieldProps) => {
  const dispatch = useAppDispatch()
  const { editVariants } = useAppSelector((state) => state.products.variants)
  const [editVariant, setEditVariant] = useState<IVariant>(variant)
  const [extraPrice, setExtraPrice] = useState<number>(variant.extraPrice)

  // Set edit variant
  useEffect(() => {
    if (editVariants && editVariants.length > 0) {
      const index = editVariants.findIndex((varr) => varr.id === variant.id)
      if (index !== -1) {
        setEditVariant((prev) => ({ ...prev, ...editVariants[index] }))
      }
    }
  }, [editVariants])

  /**
   *
   */
  useEffect(() => {
    dispatch(
      updateProductVariantField({
        ...editVariant,
        extraPrice
      })
    )
  }, [extraPrice])

  return (
    <div className="products__variants__drawer__variant flex mt-7 items-center justify-between h-fit overflow-x-auto  w-full">
      <span className="min-w-[100px]  text-primary-blue_dark_1">
        {editVariant.name.toLowerCase()}
      </span>

      <span className="mx-3 w-[180px]">
        <TextInput
          value={extraPrice as number}
          name="extraPrice"
          type="number"
          placeholder="Enter extra price"
          onChange={(e) => {
            // The input's string value is stored as-is in number-typed state
            setExtraPrice(e.target.value as unknown as number)
          }}
        />
      </span>
      <span className=" w-[180px]">
        <TextInput
          value={editVariant.quantity as number}
          name="quantity"
          placeholder="Enter quantity"
          onChange={(e) => {
            console.log(e)
            // dispatch(
            //   updateProductVariantField({
            //     ...editVariant,
            //     quantity: e.target.value
            //   })
            // )
          }}
        />
      </span>
    </div>
  )
}

export default VariantField
