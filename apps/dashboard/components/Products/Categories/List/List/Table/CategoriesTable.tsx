import Table from 'antd/lib/table'
import Router from 'next/router'
import { useEffect, useState } from 'react'
import { Dropdown } from 'antd'
import Image from 'next/image'
import TableRender from '@/components/Common/Tables/TableRender'

export interface DataType {
  uuid: string
  name: string

  subcategories: number
  products: number
  image: string
}

interface CategoriesTableProps {
  categories: DataType[]
  handleDelete: (uuid: string) => void
}

const CategoriesTable = ({
  categories,
  handleDelete
}: CategoriesTableProps) => {
  const [dataSource, setDataSource] = useState<DataType[]>([])

  useEffect(() => {
    if (categories) {
      setDataSource(categories)
    }
  }, [categories])

  return (
    <div className="bg-white">
      <TableRender
        title="All Categories"
        render={({ rowSelection }) => {
          const columns: any = [
            {
              title: <span className="relative -left-5">Name</span>,
              dataIndex: 'name',
              width: 180,
              render: (name: string, record: any) => {
                return (
                  <div className="flex items-center relative -left-[22px] pl-3">
                    {record.image && (
                      <div
                        className="mr-1 "
                        style={{
                          width: '50px',
                          height: '50px'
                        }}
                      >
                        <Image
                          src={record.image + '/tr:w-60,h-60'}
                          alt={record.name}
                          height={50}
                          width={50}
                          style={{ objectFit: 'cover' }}
                          className="rounded-full"
                        />
                      </div>
                    )}
                    <div className=" ml-3">
                      <button
                        type="button"
                        className="font-base text-primary-blue_dark_1"
                        style={{
                          fontWeight: 500
                        }}
                        onClick={() =>
                          Router.push(
                            '/category/edit?uuid=' +
                              encodeURIComponent(record.uuid)
                          )
                        }
                      >
                        {name}
                      </button>
                    </div>
                  </div>
                )
              }
            },
            {
              title: 'Subcategories',
              dataIndex: 'subcategories',
              width: 220,
              render: (number: string) => (
                <span className="text-secondary font-xs">{number}</span>
              )
            },
            {
              title: 'Products',
              dataIndex: 'products',
              width: 160,
              render: (number: number) => {
                return (
                  <>
                    <div className="flex items-center">
                      <span className="text-secondary font-base">{number}</span>
                    </div>
                  </>
                )
              }
            },
            {
              title: '',
              key: 'operation',
              width: 50,
              className: 'cm__table__action',
              render: (_: any, record: any) => {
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
                                  '/category/edit?uuid=' +
                                    encodeURIComponent(record.uuid)
                                )
                              }
                            >
                              <Image
                                src="/store/static-assets/icons/edit.png"
                                alt="Edit Row"
                                height={16}
                                width={16}
                                style={{ objectFit: 'contain' }}
                              />
                              <span className="ml-2">Edit Selected</span>
                            </button>
                            <button
                              className="cm__table__dropdown__item"
                              onClick={() => handleDelete(record.uuid)}
                            >
                              <Image
                                src="/store/static-assets/icons/remove.png"
                                alt="Delete Row"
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
                      <div className="mb-1 relative text-right pr-5">
                        <button className="text-secondary ">
                          <i className="fa fa-ellipsis-h" aria-hidden="true" />
                        </button>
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
              rowKey="id"
              dataSource={dataSource}
              scroll={{ x: 985 }}
              pagination={{
                total: Math.floor(dataSource.length * 4),
                showSizeChanger: false,
                pageSize: 10,

                position: ['bottomLeft'],
                className: 'cm__table__pagination pl-2 py-5 pt-1',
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

export default CategoriesTable
