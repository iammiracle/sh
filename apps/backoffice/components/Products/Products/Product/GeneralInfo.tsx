// import { KeyboardEvent } from 'react'
import { InputNumber } from 'antd'
import TextInput from '@/components/Common/TextInput'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { updateProductField } from '@/redux/products/products.reducer'

const GeneralInfo = () => {
  const { name, description, price, stockQuantity } = useAppSelector(
    (state) => state.products.product
  )
  const dispatch = useAppDispatch()

  /**
   * Should have a better implementation to include the backend side
   */
  // const removeTagData = (indexToRemove: number) => {
  //   const getTag = tags![indexToRemove].tag
  //   dispatch(
  //     removeProductTag({
  //       tag: getTag
  //     })
  //   )
  // }

  // const addTagData = (event: KeyboardEvent<HTMLInputElement>) => {
  //   const target = event.target as HTMLInputElement

  //   if (target.value !== '') {
  //     dispatch(
  //       addProductTag({
  //         value: { id: Date.now().toString(), tag: target.value }
  //       })
  //     )
  //     target.value = ''
  //   }
  // }

  return (
    <div className="product__edit__general__info cm-border">
      <div className="mt-0">
        <TextInput
          labelTitle="Product Name"
          name="name"
          onChange={(e) => {
            dispatch(
              updateProductField({ fieldName: 'name', value: e.target.value })
            )
          }}
          onBlur={() => {}}
          value={name as string}
        />
        <div className="mt-5">
          <label
            htmlFor="Description"
            className="text-primary-blue_dark_1 mb-4 block font-xs"
          >
            Description
          </label>
          <textarea
            name="description"
            rows={4}
            value={description as string}
            onChange={(e) => {
              dispatch(
                updateProductField({
                  fieldName: 'description',
                  value: e.target.value
                })
              )
            }}
            className="w-full p-6 cm-border rounded-lg font-base"
          />
        </div>
        <div className="flex justify-between gap-3 mt-7">
          {/* <div className="mt-5 grid mid:grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr,200px] gap-5"> */}

          {/* <div className="input__tags">
            <label htmlFor="Tags" className="field__label" id="Tags">
              Tags
            </label>
            <div>
              <TagInput
                tags={
                  (tags && tags.length > 0 && tags.map((tag) => tag.tag)) || []
                }
                addTag={addTagData}
                removeTag={removeTagData}
              />
            </div>
            <small>Press enter key to separate tags</small>
          </div> */}
          <div className="field__quantity">
            <label htmlFor="quantity" className="field__label" id="quantity">
              Stock Quantity
            </label>
            <InputNumber
              style={{ height: '47px' }}
              value={stockQuantity ?? 0}
              min={0}
              formatter={(value) =>
                `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
              }
              parser={(value) => (value?.replace(/[^\d.]/g, '') ?? '') as unknown as number}
              onChange={(value) => {
                dispatch(
                  updateProductField({
                    fieldName: 'stockQuantity',
                    value: value ?? 0
                  })
                )
              }}
            />
          </div>
          <div className="field__price">
            <label htmlFor="pricing" className="field__label" id="pricing">
              Pricing
            </label>
            <InputNumber
              style={{ height: '47px' }}
              value={price ?? 0}
              min={0}
              formatter={(value) =>
                `₦ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
              }
              parser={(value) => (value?.replace(/[^\d.]/g, '') ?? '') as unknown as number}
              onChange={(value) => {
                dispatch(
                  updateProductField({
                    fieldName: 'price',
                    value: value ?? 0
                  })
                )
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default GeneralInfo
