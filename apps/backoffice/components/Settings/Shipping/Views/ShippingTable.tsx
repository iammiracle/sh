import Table, { ColumnsType } from 'antd/lib/table'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import TableRender from '@/components/Common/Tables/TableRender'
import { IShippingOption } from '@/redux/types/shipping'

interface ShippingProps {
  options: IShippingOption[]
  handleDelete: (uuid: string) => void
  handleEdit: (option: IShippingOption) => void
}

const Shipping = ({ handleDelete, options, handleEdit }: ShippingProps) => {
  const [dataSource, setDataSource] = useState<any[]>([])
  useEffect(() => {
    setDataSource(options || [])
  }, [options])

  return (
    <div>
      <TableRender
        showFilters={false}
        showSort={false}
        title="All Shipping"
        render={({ rowSelection }) => {
          const columns: ColumnsType<any[]> = [
            {
              title: 'Name',
              dataIndex: 'name',
              width: 200,
              render: (name) => {
                return (
                  <>
                    <div className="cm__table__info">{name}</div>
                  </>
                )
              }
            },
            {
              title: 'Price',
              dataIndex: 'price',
              width: 150,
              render: (price) => {
                return (
                  <span className="text-secondary font-base ml-1 capitalize">
                    {price}
                  </span>
                )
              }
            },
            {
              title: 'Visible on checkpoint',
              dataIndex: 'visibleOnCheckout',
              width: 150,
              render: (active) => {
                return (
                  <span className="text-secondary font-base ml-1">
                    {active ? 'visible' : 'not visible'}
                  </span>
                )
              }
            },

            {
              key: 'operation',
              width: 98,
              className: 'cm__table__action',
              render: (_, record: any) => {
                return (
                  <div className="text-center   ">
                    <div className="    shipping__table__action__icons  ">
                      <button
                        onClick={() => {
                          handleEdit(record)
                        }}
                        className=""
                      >
                        <Image
                          src="/store/static-assets/icons/edit.png"
                          alt="Mail"
                          height={16}
                          width={16}
                          style={{ objectFit: 'contain' }}
                        />
                      </button>

                      <button onClick={() => handleDelete(record.uuid)}>
                        <Image
                          src="/store/static-assets/icons/remove.png"
                          alt="Delete"
                          height={16}
                          width={16}
                          style={{ objectFit: 'contain' }}
                        />
                      </button>
                    </div>

                    {/* <div className="flex relative items-center group-hover:hidden">
                      <div className="cm__table__action__icons cm__table__action__icons__mail"></div>
                      <div className="mb-1 relative  -right-[35px]">
                        <button className="text-secondary ">
                          <i className="fa fa-ellipsis-h" aria-hidden="true" />
                        </button>
                      </div>
                    </div> */}
                  </div>
                )
              }
            }
          ]

          return (
            <Table
              rowSelection={rowSelection}
              className="cm__table__hover group"
              columns={columns}
              rowKey="Name"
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

export default Shipping
