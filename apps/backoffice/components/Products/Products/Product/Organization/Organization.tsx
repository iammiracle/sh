import Select from 'react-select'
import { Select as AntdSelect } from 'antd'
import ImageUpload from '../Images/Upload'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import {
  addProductImage,
  removeProductImage,
  updateProductField
} from '@/redux/products/products.reducer'
import ImageViewContainer from '../../Common/Images/View'
import Router from 'next/router'
import { ICategory } from '@/redux/types/product'

interface SelectProps {
  label: string
  value: string
}
interface OrganizationProps {
  categories: SelectProps[]
  collections: SelectProps[]
  productTypes: SelectProps[]
  measurementUnits: SelectProps[]
  handleSelect: (value: string) => void
  handleDeSelect: (value: string) => void
  collectionDisabled: boolean
  collectionValues: SelectProps[]
}

const Organization = ({
  categories,
  collections,
  productTypes,
  measurementUnits,
  handleDeSelect,
  collectionDisabled,
  handleSelect,
  collectionValues
}: OrganizationProps) => {
  /**
   * Set category and collections and types
   */

  const options: {
    categories?: SelectProps[]
    collections?: SelectProps[]
    types?: SelectProps[]
    measurementUnits?: SelectProps[]
  } = {
    categories,
    collections,
    types: productTypes,
    measurementUnits
  }
  /**
   *
   */
  const dispatch = useAppDispatch()
  /**
   * Set images
   */
  const values = useAppSelector((state) => state.products.product)

  return (
    <div className="product__edit__organization cm-border">
      <div className="mt-0">
        <div>
          <label htmlFor="category">Category</label>
          <Select
            options={options.categories}
            name="category"
            onChange={(e) => {
              // Single, non-clearable select: only a chosen option is reported
              if (!e) return
              dispatch(
                updateProductField({
                  fieldName: 'category',
                  value: {
                    id: e.value,
                    name: e.label
                  } as ICategory
                })
              )
            }}
            value={
              options.categories?.filter(
                (category) => category.label === values.category?.name
              )[0]
            }
            classNamePrefix="select__inner"
            placeholder={'Select a category'}
          />
        </div>

        {Router.pathname === '/product/edit' && (
          <div className="mt-7">
            <label htmlFor="collection">Collection</label>
            <AntdSelect
              value={collectionValues}
              disabled={collectionDisabled}
              mode="multiple"
              style={{ width: '100%' }}
              placeholder="Select collections "
              // antd reports the raw option value (a string) to these two,
              // although its types infer the labelled object from `value`
              onSelect={(value) => handleSelect(value as unknown as string)}
              onDeselect={(value) => handleDeSelect(value as unknown as string)}
              options={options.collections}
              className="product__edit__organization__collection"
            />
          </div>
        )}
        {/* 
        <div className="my-7">
          <div className="product__edit__organization__measurement">
            <label htmlFor="phone number">Measurements</label>

            <Input.Group
              compact
              className="product__edit__organization__measurement__inputGroup"
            >
              <Select
                classNamePrefix="product__edit__organization__measurement__inputGroup__select__inner"
                onChange={(e: any) => {
                  dispatch(
                    updateProductField({
                      fieldName: 'measurementUnit',
                      value: e.value as string
                    })
                  )
                }}
                placeholder={'Select'}
                options={options.measurementUnits}
                value={
                  options.measurementUnits?.filter(
                    (unit) => unit.value === values.measurementUnit
                  )[0]
                }
              />

              <Input
                type={'number'}
                name="measurement"
                className="product__edit__organization__measurement__inputGroup__input"
                placeholder="Enter Value"
                onChange={(e: any) => {
                  dispatch(
                    updateProductField({
                      fieldName: 'measurementValue',
                      value: e.target.value as number
                    })
                  )
                }}
                value={values.measurementValue}
              />
            </Input.Group>
          </div>
        </div>  */}
      </div>

      {/* Media */}
      <p className="text-primary-blue_dark_1 my-7 mb-5 text-xs">
        Product Images
      </p>
      <div className="product__edit__media ">
        <span className="flex flex-wrap w-full gap-y-3 h-fit pb-3  justify-around ">
          {[0, 1, 2, 3].map((num) => {
            if (values.images && values.images[num]) {
              return (
                <ImageViewContainer
                  key={num}
                  name={values.images[num].name}
                  src={values.images[num].url}
                  uuid={values.images[num].uuid}
                  localImage={values.images[num].localImage}
                  removeLocalImage={removeProductImage}
                />
              )
            }
            return <ImageUpload key={num} addImage={addProductImage} />
          })}
        </span>
      </div>
    </div>
  )
}

export default Organization
