import Table, { ColumnsType } from 'antd/lib/table'
import Router from 'next/router'
import Header from './Header'

import Image from 'next/image'
import { Dropdown } from 'antd'
import { useEffect, useState } from 'react'
import TableRender from '@/components/Common/Tables/TableRender'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
dayjs.extend(relativeTime)

interface DataType {
  id: number | string
  uuid: string

  fullName: string
  firstName: string
  lastName: string
  email: string
  country: string
  phone: string | number
  lastOrder: string

  price: number
}
interface CustomersListProps {
  customers: DataType[]
  handleDelete: (uuid: string) => void
}

const CustomersList = ({ customers, handleDelete }: CustomersListProps) => {
  const [dataSource, setDataSource] = useState<any[]>([])
  useEffect(() => {
    setDataSource(customers || [])
  }, [customers])

  return (
    <div className="pt-6 px-7 overflow-hidden">
      <Header />
      <TableRender
        title="All Customers"
        render={({ rowSelection, selectedRowKeys, setSelectedRowKeys }) => {
          const columns: ColumnsType<any[]> = [
            {
              title: 'Customer Name',
              dataIndex: 'fullName',
              width: 200,
              render: (fullName, record: any) => {
                return (
                  <>
                    <div className="cm__table__info">
                      <div className="cm__table__name">
                        {record.firstName?.substring(0, 1)}
                        {record.lastName?.substring(0, 1)}
                      </div>
                      <div>
                        <button
                          type="button"
                          className="font-base text-primary-blue_dark_1 ml-3"
                          style={{
                            fontWeight: 400
                          }}
                          onClick={() =>
                            Router.push(
                              '/customer/details?uuid=' +
                                encodeURIComponent(record.uuid)
                            )
                          }
                        >
                          {fullName}
                        </button>
                        <span
                          className="text-secondary font-xs ml-3 -mt-[3px] block"
                          style={{
                            fontSize: '11.5px',
                            textTransform: 'lowercase'
                          }}
                        >
                          {record.email}
                        </span>
                      </div>
                    </div>
                  </>
                )
              }
            },
            {
              title: 'Country',
              dataIndex: 'country',
              width: 150,
              render: (country) => {
                return (
                  <span className="text-secondary font-base ml-1 capitalize">
                    {country}
                  </span>
                )
              }
            },
            {
              title: 'Phone',
              dataIndex: 'phone',
              width: 150,
              render: (phone) => {
                return (
                  <span className="text-secondary font-base ml-1">{phone}</span>
                )
              }
            },
            {
              title: 'Spent',
              dataIndex: 'price',
              width: 135,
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
              title: 'Last Order',
              dataIndex: 'lastOrder',
              width: 135,
              render: (lastOrder: string) => {
                return (
                  <>
                    <div className="flex items-center">
                      <span className="text-secondary font-base ml-1">
                        {lastOrder !== 'Unknown'
                          ? dayjs(lastOrder).fromNow().toString()
                          : 'Unknown'}
                      </span>
                    </div>
                  </>
                )
              }
            },
            {
              title: (
                <Dropdown
                  trigger={['click']}
                  popupRender={() =>
                    <>
                      <div className="cm__table__dropdown" key="dropdown">
                        <button className="cm__table__dropdown__item">
                          <Image
                            src="/store/static-assets/icons/mail-dark.png"
                            alt="Send Email"
                            height={16}
                            width={16}
                            style={{ objectFit: 'contain' }}
                          />
                          <span className="ml-2">Send email to all</span>
                        </button>
                        <button
                          className="cm__table__dropdown__item"
                          onClick={() => {
                            if (selectedRowKeys.length > 0) {
                              const newData = dataSource.filter(
                                (item: any) =>
                                  selectedRowKeys.includes(item.id) === false
                              )
                              setDataSource(newData)
                              setSelectedRowKeys([])
                            }
                          }}
                        >
                          <Image
                            src="/store/static-assets/icons/remove.png"
                            alt="Remove"
                            height={16}
                            width={16}
                            style={{ objectFit: 'contain' }}
                          />
                          <span className="ml-2">Remove Selected</span>
                        </button>
                      </div>
                    </>
                  }
                  placement="bottom"
                >
                  <div className="flex relative items-center">
                    <div className="mb-1 relative  -right-[35px]">
                      <button className="text-secondary ">
                        <i className="fa fa-ellipsis-h" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </Dropdown>
              ),
              key: 'operation',
              width: 98,
              className: 'cm__table__action',
              render: (_, record: any) => {
                return (
                  <div className="text-center ">
                    <Dropdown
                      trigger={['click']}
                      popupRender={() =>
                        <>
                          <div className="cm__table__dropdown" key="dropdown">
                            <button
                              className="cm__table__dropdown__item"
                              onClick={() => handleDelete(record.uuid)}
                            >
                              <Image
                                src="/store/static-assets/icons/remove.png"
                                alt="Delete"
                                height={16}
                                width={16}
                                style={{ objectFit: 'contain' }}
                              />
                              <span className="ml-2">Remove Selected</span>
                            </button>
                            <button className="cm__table__dropdown__item">
                              <Image
                                src="/store/static-assets/icons/mail-dark.png"
                                alt="Mail"
                                height={16}
                                width={16}
                                style={{ objectFit: 'contain' }}
                              />
                              <span className="ml-2">Send email to all</span>
                            </button>
                          </div>
                        </>
                      }
                      placement="bottom"
                    >
                      <div className="flex relative items-center">
                        <div className="cm__table__action__icons cm__table__action__icons__mail">
                          <div className="mr-5">
                            <Image
                              src="/store/static-assets/icons/mail.png"
                              alt="Mail"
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

export default CustomersList
