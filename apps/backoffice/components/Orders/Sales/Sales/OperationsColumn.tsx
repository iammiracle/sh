import { Dropdown } from 'antd'
import type { ColumnsType } from 'antd/lib/table'
import Image from 'next/image'
import Router from 'next/router'
import type { DataType, SalesOrderProps } from './types'

export const getSalesOperationsColumn = ({
  handleDelete,
  handleUpdate
}: Pick<
  SalesOrderProps,
  'handleDelete' | 'handleUpdate'
>): ColumnsType<DataType>[number] => ({
  title: '',
  key: 'operation',
  width: 98,
  className: 'cm__table__action',
  render: (_, record) => {
    return (
      <div className="text-center">
        <Dropdown
          trigger={['click']}
          popupRender={() => (
            <>
              <div className="cm__table__dropdown" key="dropdown">
                <button
                  className="cm__table__dropdown__item"
                  onClick={() =>
                    Router.push(
                      '/order/details?uuid=' + encodeURIComponent(record.uuid)
                    )
                  }
                >
                  <Image
                    src="/store/static-assets/icons/eye.png"
                    alt="Order Details"
                    height={16}
                    width={16}
                    style={{ objectFit: 'contain' }}
                  />
                  <span className="ml-2">Order Details</span>
                </button>
                <button
                  onClick={() => {
                    handleUpdate(record.uuid, 'packed')
                  }}
                  className="cm__table__dropdown__item"
                >
                  <Image
                    src="/store/static-assets/icons/truck.png"
                    alt="Delivered"
                    height={16}
                    width={16}
                    style={{ objectFit: 'contain' }}
                  />
                  <span className="ml-2">Mark as Packed</span>
                </button>
                <button
                  onClick={() => {
                    handleUpdate(record.uuid, 'shipped')
                  }}
                  className="cm__table__dropdown__item"
                >
                  <Image
                    src="/store/static-assets/icons/cash.png"
                    alt="Paid"
                    height={16}
                    width={16}
                    style={{ objectFit: 'contain' }}
                  />
                  <span className="ml-2">Mark as Shipped</span>
                </button>
                <button className="cm__table__dropdown__item">
                  <Image
                    src="/store/static-assets/icons/invoice.png"
                    alt="Send Invoice"
                    height={16}
                    width={16}
                    style={{ objectFit: 'contain' }}
                  />
                  <span className="ml-2">Send Invoice</span>
                </button>
                <button
                  className="cm__table__dropdown__item"
                  onClick={() => handleDelete(record.uuid)}
                >
                  <Image
                    src="/store/static-assets/icons/remove.png"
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
            <div className="cm__table__action__icons cm__table__action__icons__view">
              <div className="mr-5">
                <Image
                  src="/store/static-assets/icons/truck.png"
                  alt="Truck"
                  height={16}
                  width={16}
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <div>
                <Image
                  src="/store/static-assets/icons/eye.png"
                  alt="View"
                  height={16}
                  width={16}
                  style={{ objectFit: 'contain' }}
                />
              </div>
            </div>
            <div className="mb-1 relative  -right-[35px]">
              <button className="text-secondary ">
                <i className="fa fa-ellipsis-h" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Dropdown>
      </div>
    )
  }
})
