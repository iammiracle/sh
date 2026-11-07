import { Dropdown } from 'antd'
import Table, { ColumnsType } from 'antd/lib/table'
import Image from 'next/image'

import Router from 'next/router'
import React, { useEffect, useState } from 'react'
import TableRender from '@/components/Common/Tables/TableRender'

import Header from './Header'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'

dayjs.extend(relativeTime)

interface DataType {
  uuid: string

  fullName: string | React.ReactNode
  firstName: string
  lastName: string
  purchased: number
  date: string
  number: string
  price: number
  status: string
}

interface SalesOrderProps {
  orders: DataType[]
  handleDelete: (uuid: string) => void
  handleUpdate: (uuid: string, cmd: 'packed' | 'shipped') => void
}
const SalesOrder = ({
  orders,
  handleDelete,
  handleUpdate
}: SalesOrderProps) => {
  /**
   * Set orders data
   */
  const [dataSource, setDataSource] = useState<any[]>([])

  useEffect(() => {
    setDataSource(orders)
  }, [orders])

  return (
    <div className=" pt-6 px-7 overflow-hidden">
      <Header />
      <TableRender
        title="All Orders"
        render={({ rowSelection }) => {
          const columns: ColumnsType<any[]> = [
            {
              title: <span className="relative -left-2">Order ID</span>,
              dataIndex: 'uuid',
              width: 99,
              render: (uuid: string, record: any) => {
                return (
                  <button
                    type="button"
                    className="font-base text-primary-blue_dark_1 ml-3 z-50 relative -left-[25px]"
                    onClick={() =>
                      Router.push(
                        '/order/details?uuid=' + encodeURIComponent(uuid)
                      )
                    }
                  >
                    #{record.number}
                  </button>
                )
              }
            },
            {
              title: 'Customer',
              dataIndex: 'fullName',
              width: 200,
              render: (fullName, record: any) => {
                return (
                  <>
                    <div className="cm__table__info relative -left-2">
                      <div className="cm__table__name">
                        {record.lastName?.substring(0, 1)}
                        {record.firstName?.substring(0, 1)}
                      </div>
                      <button
                        type="button"
                        className="font-base text-primary-blue_dark_1 ml-3"
                        style={{
                          fontWeight: 400
                        }}
                        onClick={() =>
                          Router.push(
                            '/order/details?uuid=' +
                              encodeURIComponent(record.uuid)
                          )
                        }
                      >
                        {fullName}
                      </button>
                    </div>
                  </>
                )
              }
            },
            {
              title: 'Purchased',
              dataIndex: 'purchased',
              width: 150,
              render: (purchased) => {
                return (
                  <span className="text-secondary font-base ml-1">
                    {purchased > 1 ? `${purchased} items` : `${purchased} item`}
                  </span>
                )
              }
            },
            {
              title: 'Date',
              dataIndex: 'date',
              width: 150,
              render: (date) => {
                return (
                  <>
                    <div className="flex items-center">
                      <span className="text-secondary font-base ml-1">
                        {dayjs(date).fromNow().toString()}
                      </span>
                    </div>
                  </>
                )
              }
            },
            {
              title: 'Total',
              dataIndex: 'price',
              width: 140,
              render: (price) => {
                return (
                  <>
                    <span
                      className="font-xs text-primary-blue_dark_1"
                      style={{
                        fontWeight: 500
                      }}
                    >
                      ₦ {price}
                    </span>
                  </>
                )
              }
            },
            {
              title: 'Status',
              dataIndex: 'status',
              width: 120,
              render: (status) => {
                const formattedStatus = status.toLowerCase()
                let color = 'text-primary-green_dark_1 bg-green-100'

                if (formattedStatus === 'confirmed') {
                  color = 'text-primary-green_dark_1 bg-green-100'
                } else if (formattedStatus === 'shipped') {
                  color = 'text-purple-500 bg-purple-100'
                } else if (formattedStatus === 'cancelled') {
                  color = 'text-primary-danger bg-red-100'
                } else if (formattedStatus === 'packed') {
                  color = 'text-yellow-500 bg-yellow-100'
                } else if (formattedStatus === 'delivered') {
                  color = 'text-orange-500 bg-orange-100'
                } else if (formattedStatus === 'returned') {
                  color = 'text-violet-500 bg-violet-100'
                } else {
                  color = 'text-primary-blue_light_3 bg-blue-100'
                }

                return (
                  <span
                    className={`${color} font-xs py-[3px] px-[7px] rounded-md inline-block text-center`}
                    style={{
                      minWidth: '80px',
                      fontSize: '12px'
                    }}
                  >
                    {status}
                  </span>
                )
              }
            },
            {
              title: '',
              key: 'operation',
              width: 98,
              className: 'cm__table__action',
              render: (_, record: any) => {
                return (
                  <div className="text-center">
                    <Dropdown
                      trigger={['click']}
                      popupRender={() =>
                        <>
                          <div className="cm__table__dropdown" key="dropdown">
                            <button
                              className="cm__table__dropdown__item"
                              onClick={() =>
                                Router.push(
                                  '/order/details?uuid=' +
                                    encodeURIComponent(record.uuid)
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
                      }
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
                            <i
                              className="fa fa-ellipsis-h"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                    </Dropdown>
                  </div>
                )
              }
            }
          ]

          return (
            <Table
              rowSelection={rowSelection}
              className="cm__table__hover"
              columns={columns}
              rowKey="orderID"
              dataSource={dataSource}
              scroll={{ x: 985 }}
              pagination={{
                total: Math.floor(dataSource.length * 4),
                showSizeChanger: false,
                pageSize: 10,
                position: ['bottomLeft'],
                className: 'cm__table__pagination cm-border h-20',
                itemRender: (_: any, type: string, originalElement: any) => {
                  if (type === 'prev') {
                    return (
                      <button className=" cm__table__pagination__prev">
                        Prev
                      </button>
                    )
                  }
                  if (type === 'next') {
                    return (
                      <button className="cm__table__pagination__next">
                        Next
                      </button>
                    )
                  }
                  return originalElement
                }
              }}
            />
          )
        }}
      />
    </div>
  )
}

export default SalesOrder
