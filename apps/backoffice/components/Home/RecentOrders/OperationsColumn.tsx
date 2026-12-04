import { Dropdown } from 'antd'
import type { ColumnsType } from 'antd/lib/table'
import AppIcon from '@/components/Common/AppIcon'
import Router from 'next/router'
import type { DataType } from './types'

export const getOperationsColumn = (
  handleDeleteOrder: (orderID: string | number) => void
): ColumnsType<DataType>[number] => ({
  title: '',
  key: 'operation',
  width: 110,
  className: 'recent__orders__table__action',
  render: (_, record) => {
    return (
      <div className="text-right">
        <Dropdown
          trigger={['click']}
          popupRender={() => (
            <>
              <div className="recent__orders__table__dropdown" key="dropdown">
                <button
                  className="recent__orders__table__dropdown__item"
                  onClick={() =>
                    Router.push(
                      '/orders/details?id= ' +
                        encodeURIComponent(record.orderID)
                    )
                  }
                >
                  <AppIcon
                    name="eye"
                    alt="Order Details"
                    height={16}
                    width={16}
                    style={{ objectFit: 'contain' }}
                  />
                  <span className="ml-2">Order Details</span>
                </button>
                <button className="recent__orders__table__dropdown__item">
                  <AppIcon
                    name="truck"
                    alt="Delivered"
                    height={16}
                    width={16}
                    style={{ objectFit: 'contain' }}
                  />
                  <span className="ml-2">Mark as Delivered</span>
                </button>
                <button className="recent__orders__table__dropdown__item">
                  <AppIcon
                    name="cash"
                    alt="Paid"
                    height={16}
                    width={16}
                    style={{ objectFit: 'contain' }}
                  />
                  <span className="ml-2">Mark as Paid</span>
                </button>
                <button className="recent__orders__table__dropdown__item">
                  <AppIcon
                    name="invoice"
                    alt="Send Invoice"
                    height={16}
                    width={16}
                    style={{ objectFit: 'contain' }}
                  />
                  <span className="ml-2">Send Invoice</span>
                </button>
                <button
                  className="recent__orders__table__dropdown__item"
                  onClick={() => handleDeleteOrder(record.orderID)}
                >
                  <AppIcon
                    name="delete"
                    alt="Deleted"
                    height={16}
                    width={16}
                    style={{ objectFit: 'contain' }}
                  />
                  <span className="ml-2">Remove Order</span>
                </button>
              </div>
            </>
          )}
          placement="bottom"
        >
          <div className="flex relative items-center">
            <div className="recent__orders__table__action__icons">
              <div className="mr-5">
                <AppIcon
                  name="truck"
                  alt="Truck"
                  height={16}
                  width={16}
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <div>
                <AppIcon
                  name="eye"
                  alt="View"
                  height={16}
                  width={16}
                  style={{ objectFit: 'contain' }}
                />
              </div>
            </div>
            <div className="mb-1">
              <button className="text-secondary">
                <AppIcon name="more" />
              </button>
            </div>
          </div>
        </Dropdown>
      </div>
    )
  }
})
