import { InputNumber } from 'antd'
import TextInput from '@/components/Common/TextInput'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { updateProductField } from '@/redux/products/products.reducer'

const Inventory = () => {
  const { sku, stockQuantity } = useAppSelector(
    (state) => state.products.product
  )
  const dispatch = useAppDispatch()

  return (
    <div className="product__inventory cm-border">
      <h3 className="product__inventory__heading">Inventory</h3>
      <div className="mt-7">
        <div className="mt-5 grid mid:grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr,200px] gap-5">
          <TextInput
            value={sku as string}
            labelTitle="SKU"
            name="sku"
            onChange={(e) => {
              dispatch(
                updateProductField({ fieldName: 'sku', value: e.target.value })
              )
            }}
            onBlur={() => {}}
          />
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
        </div>
      </div>
    </div>
  )
}

export default Inventory
