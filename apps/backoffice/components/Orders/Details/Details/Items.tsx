import { Table } from 'antd'
import type { ColumnsType } from 'antd/lib/table'
import Image from 'next/image'

import { useMemo } from 'react'
import AppIcon from '@/components/Common/AppIcon'

interface DataType {
  id: string
  name: string
  quantity: number
  image: string
  price: number
}

const columns: ColumnsType<DataType> = [
  {
    title: 'Item Details',
    dataIndex: 'name',
    render: (_, record) => {
      return (
        <>
          <div className="details__item__table__info ">
            <div className="details__item__table__image">
              {record.image ? (
                <Image
                  src={record.image}
                  alt={record.name}
                  height={70}
                  width={70}
                />
              ) : (
                <div className="flex h-[70px] w-[70px] items-center justify-center rounded bg-primary-grey/10 text-primary-grey_light">
                  <AppIcon name="media" alt={record.name} width={28} height={28} />
                </div>
              )}
            </div>
            <div className="ml-3 flex items-center">
              <button
                type="button"
                className="font-base text-primary-blue_dark_1"
              >
                {record.name}
              </button>
            </div>
          </div>
        </>
      )
    }
  },

  {
    title: 'Price',
    dataIndex: 'price',
    render: (price) => {
      return (
        <>
          <span className="font-xs text-primary-blue_dark_1">₦ {price}</span>
        </>
      )
    }
  },
  {
    title: 'Quantity',
    dataIndex: 'quantity',
    width: 100
  },
  {
    title: 'Total',
    dataIndex: 'total',
    width: 100,
    render: (_, record) => {
      return (
        <>
          <span className="font-xs text-primary-blue_dark_1">
            ₦ {record.price * record.quantity}
          </span>
        </>
      )
    }
  }
]

interface ItemsProps {
  products: DataType[]
  shippingCost: number
  taxFee: number
  totalPrice: number
}

const Items = ({ products, shippingCost, taxFee, totalPrice }: ItemsProps) => {
  const dataSource = useMemo(() => products || [], [products])
  return (
    <div className="details__item cm-border rounded-md">
      <h4 className="details__item__title mb-8">Order Items</h4>
      <Table
        className="details__item__table"
        columns={columns}
        dataSource={dataSource}
        pagination={false}
        scroll={{ x: 700 }}
        footer={() => (
          <div className="details__item__footer">
            <div className="details__item__footer__content">
              <h5 className="font-xs  mb-3">Order Note</h5>
              <p
                className="font-xs"
                style={{
                  fontSize: '12px'
                }}
              >
                Ship all the ordered items together by friday and I send you an
                <span className="block">
                  email please check out that email. Thanks!
                </span>
              </p>
            </div>
            <div className="details__item__footer__total">
              <div className="details__item__footer__grid">
                <p className="font-xs text-secondary">Subtotal</p>
                <p className="font-xs text-secondary details__item__footer__amount">
                  ₦ {totalPrice}
                </p>
                <p className="font-xs text-secondary">Shipping Cost</p>
                <p className="font-xs text-secondary details__item__footer__amount">
                  ₦ {shippingCost || 0}
                </p>
                <p className="font-xs text-secondary">Tax Fee</p>
                <p className="font-xs text-secondary details__item__footer__amount">
                  ₦ {taxFee || 0}
                </p>
              </div>
              <div className="mt-4">
                <hr />
                <div className="details__item__footer__grid mt-4">
                  <p
                    className="font-xs text-primary-blue_dark_1"
                    style={{
                      fontWeight: 600
                    }}
                  >
                    Total
                  </p>
                  <p
                    className="font-xs text-primary-blue_dark_1 details__item__footer__amount"
                    style={{
                      fontWeight: 600
                    }}
                  >
                    ₦ {totalPrice}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      />
    </div>
  )
}

export default Items
