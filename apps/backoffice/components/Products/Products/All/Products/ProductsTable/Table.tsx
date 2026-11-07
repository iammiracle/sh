import Router from 'next/router'
import Image from 'next/image'
import Table, { ColumnsType } from 'antd/lib/table'
import { useEffect, useState } from 'react'
import { Dropdown } from 'antd'

import TableRender from '@/components/Common/Tables/TableRender'
import Link from 'next/link'

interface ProductProps {
  uuid: string
  sku: string
  category: string | undefined | null
  stock: number
  name: string
  price: number | undefined | null
}
interface TableProductsProps {
  products: ProductProps[]
  handleDelete: (uuid: string) => void
}

const TableProducts = ({ products, handleDelete }: TableProductsProps) => {
  const [dataSource, setDataSource] = useState<any[]>([])

  useEffect(() => {
    setDataSource(products || [])
  }, [products])

  return (
    <div className="bg-white">
      <TableRender
        title="All Products"
        render={({ rowSelection }) => {
          const columns: ColumnsType<any[]> = [
            {
              title: <span className="relative -left-1">Name</span>,
              dataIndex: 'name',
              render: (name: string, record: any) => {
                return (
                  <div className="flex items-center relative -left-[22px] pl-3">
                    {record.image && (
                      <div
                        className="mr-1"
                        style={{
                          width: '50px',
                          height: '50px'
                        }}
                      >
                        <Image
                          src={
                            record.image[0] === '/'
                              ? record.image
                              : '/' + record.image
                          }
                          alt={record.name}
                          height={50}
                          width={50}
                          style={{ objectFit: 'contain' }}
                        />
                      </div>
                    )}
                    <div>
                      <button
                        type="button"
                        className="font-base text-primary-blue_dark_1"
                        style={{
                          fontWeight: 500
                        }}
                        onClick={() =>
                          Router.push(
                            '/product/edit?uuid=' +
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
              title: 'SKU',
              dataIndex: 'sku',
              width: 95,
              render: (sku: string) => (
                <span className="text-secondary">{sku}</span>
              )
            },
            {
              title: 'Stock',
              dataIndex: 'stock',
              width: 95,
              render: (stock: string) => (
                <span className="text-secondary">{stock}</span>
              )
            },
            {
              title: 'Price',
              dataIndex: 'price',
              width: 150,
              render: (price: number) => {
                return (
                  <>
                    <span className="font-xs text-primary-blue_dark_1">
                      ₦ {price}
                    </span>
                  </>
                )
              }
            },
            {
              title: 'Category',
              dataIndex: 'category',
              width: 180,
              render: (category: string) => (
                <span className="text-secondary font-xs">{category}</span>
              )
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
                            <Link
                              passHref
                              href={'/product/edit?uuid=' + record.uuid}
                            >
                              <button className="cm__table__dropdown__item">
                                <Image
                                  src="/store/static-assets/icons/edit.png"
                                  alt="Edit Row"
                                  height={16}
                                  width={16}
                                  style={{ objectFit: 'contain' }}
                                />
                                <span className="ml-2">Edit Selected</span>
                              </button>
                            </Link>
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
                      <div className="flex relative items-center">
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

export default TableProducts
