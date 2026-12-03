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
  const [extraPrice, setExtraPrice] = useState<number>(variant.extraPrice)

  // Reflect the latest edit recorded in the store, falling back to the prop.
  const storedEdit = editVariants?.find((varr) => varr.id === variant.id)
  const editVariant = { ...variant, ...storedEdit }

  /**
   * Persist the extra price. `editVariant` is intentionally not a dependency:
   * dispatching here mutates it, so depending on it would re-dispatch forever.
   */
  useEffect(() => {
    dispatch(
      updateProductVariantField({
        ...editVariant,
        extraPrice
      })
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps -- editVariant is written by this effect, so depending on it would loop
  }, [extraPrice, dispatch])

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
