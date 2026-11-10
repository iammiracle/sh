import TableRender from '@/components/Common/Tables/TableRender'
import { Dropdown } from 'antd'
import Table, { ColumnsType } from 'antd/lib/table'
import Image from 'next/image'
import Router from 'next/router'
import { useEffect, useState } from 'react'
import Header from './Header'

interface DataType {
  id: number | string
  fullName: string
  firstName: string
  lastName: string
  phone: string
  email: string
  lastLogin: string
  verified: boolean
  status: string
  orderID?: string
}

interface UserListProps {
  users: DataType[]
}

const UserList = ({ users }: UserListProps) => {
  const [dataSource, setDataSource] = useState<DataType[]>([])
  useEffect(() => {
    setDataSource(users)
  }, [users])

  return (
    <div className="pt-6 px-7 overflow-hidden">
      <Header />
      <div className="bg-white">
        <TableRender
          title="All Users"
          render={({ rowSelection, selectedRowKeys, setSelectedRowKeys }) => {
            const columns: ColumnsType<DataType> = [
              {
                title: <span className="relative -left-2">User Name </span>,
                dataIndex: 'fullName',
                width: 220,
                render: (fullName: string, record) => {
                  return (
                    <>
                      <div className="cm__table__info relative -left-4">
                        <div className="cm__table__name">
                          {record.lastName?.substring(0, 1)}
                          {record.firstName?.substring(0, 1)}
                        </div>
                        <div>
                          <button
                            type="button"
                            className="font-base text-primary-blue_dark_1 ml-3"
                            style={{
                              fontWeight: 400,
                              left: 0
                            }}
                            onClick={() =>
                              Router.push(
                                '/user/details?id=' +
                                  encodeURIComponent(record.id)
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
                title: 'Phone',
                dataIndex: 'phone',
                width: 160,
                render: (phone: string) => {
                  return (
                    <span className="text-secondary font-base ml-1">
                      {phone}
                    </span>
                  )
                }
              },
              {
                title: 'Verified',
                dataIndex: 'verified',
                width: 160,
                render: (verified: boolean) => {
                  return (
                    <div className="text-secondary font-base flex items-center">
                      {verified && (
                        <Image
                          src="/store/static-assets/icons/check-success.png"
                          alt="PhoneNumber Verified"
                          height={13}
                          width={13}
                          style={{ objectFit: 'contain' }}
                        />
                      )}
                      {!verified && (
                        <Image
                          src="/store/static-assets/icons/warn.png"
                          alt="PhoneNumber Not Verified"
                          height={13}
                          width={13}
                          style={{ objectFit: 'contain' }}
                        />
                      )}
                      <span className="ml-2">PhoneNumber</span>
                    </div>
                  )
                }
              },
              {
                title: 'Last Login',
                dataIndex: 'lastLogin',
                width: 160,
                render: (lastLogin: string) => {
                  return (
                    <>
                      <div className="flex items-center">
                        <span className="text-secondary font-base ml-1">
                          {lastLogin}
                        </span>
                      </div>
                    </>
                  )
                }
              },
              {
                title: 'Status',
                dataIndex: 'status',
                width: 160,
                render: (status: string) => {
                  const formattedStatus = status.toLowerCase()
                  let color = 'text-primary-green_dark_1 bg-green-100'

                  if (formattedStatus === 'active') {
                    color = 'text-primary-green_dark_1 bg-green-100'
                  } else if (formattedStatus === 'inactive') {
                    color = 'text-primary-green-500 bg-blue-100'
                  } else if (formattedStatus === 'suspend') {
                    color = 'text-primary-danger bg-red-100'
                  } else if (formattedStatus === 'pending') {
                    color = 'text-yellow-500 bg-yellow-100'
                  } else {
                    color = 'text-primary-blue_light_3 bg-blue-100'
                  }

                  return (
                    <span
                      className={`${color} font-xs p-1 px-2 rounded-md inline-block text-center`}
                      style={{
                        minWidth: '80px',
                        fontSize: '13px'
                      }}
                    >
                      {status}
                    </span>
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
                            <span className="ml-2">Send Email</span>
                          </button>
                          <button className="cm__table__dropdown__item">
                            <Image
                              src="/store/static-assets/icons/suspend.png"
                              alt="Suspend"
                              height={13}
                              width={13}
                              style={{ objectFit: 'contain' }}
                            />
                            <span className="ml-2">Suspend User</span>
                          </button>
                          <button
                            className="cm__table__dropdown__item"
                            onClick={() => {
                              if (selectedRowKeys.length > 0) {
                                const newData = dataSource.filter(
                                  (item) =>
                                    selectedRowKeys.includes(item.orderID as string) ===
                                    false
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
                render: (_, record) => {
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
                                    '/user/details?id= ' +
                                      encodeURIComponent(record.orderID as string)
                                  )
                                }
                              >
                                <Image
                                  src="/store/static-assets/icons/eye.png"
                                  alt="View"
                                  height={16}
                                  width={16}
                                  style={{ objectFit: 'contain' }}
                                />
                                <span className="ml-2">View Details</span>
                              </button>
                              <button className="cm__table__dropdown__item">
                                <Image
                                  src="/store/static-assets/icons/reset.png"
                                  alt="Reset"
                                  height={16}
                                  width={16}
                                  style={{ objectFit: 'contain' }}
                                />
                                <span className="ml-2">Reset Password</span>
                              </button>
                              <button className="cm__table__dropdown__item">
                                <Image
                                  src="/store/static-assets/icons/suspend.png"
                                  alt="Suspend"
                                  height={13}
                                  width={13}
                                  style={{ objectFit: 'contain' }}
                                />
                                <span className="ml-2">Suspend User</span>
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
                                src="/store/static-assets/icons/mail.png"
                                alt="Mail"
                                height={16}
                                width={16}
                                style={{ objectFit: 'contain' }}
                              />
                            </div>
                            <div>
                              <Image
                                src="/store/static-assets/icons/suspend.png"
                                alt="Suspend"
                                height={13}
                                width={13}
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
                  className: 'cm__table__pagination pl-2 py-5 pt-1',
                  itemRender: (_, type, originalElement) => {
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
    </div>
  )
}

export default UserList
