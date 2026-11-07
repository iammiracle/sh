import Router from 'next/router'
import { useEffect, useState } from 'react'
import Table, { ColumnsType } from 'antd/lib/table'
import TableRender from '@/components/Common/Tables/TableRender'
import { Dropdown } from 'antd'
import Image from 'next/image'
import Link from 'next/link'

export type DataTypes = {
  id: string
  uuid: string
  collectionName: string
  noOfProducts: number
  availability: string
}

interface TableListProps {
  data: DataTypes[]
  handleDelete: (uuid: string) => void
}

const TableList = ({ data, handleDelete }: TableListProps) => {
  const [dataSource, setDataSource] = useState<any[]>(data)
  useEffect(() => {
    setDataSource(data)
  }, [data])

  const columns: ColumnsType<any> = [
    {
      title: <span className="relative -left-3">Collection Name </span>,
      dataIndex: 'collectionName',
      render: (name: string, record: any) => {
        return (
          <>
            <button
              className="capitalize font-xs text-primary-blue_dark_1 relative"
              onClick={() =>
                Router.push(
                  '/collection/edit?uuid=' + encodeURIComponent(record.uuid)
                )
              }
              style={{
                fontWeight: 400,
                left: '-12px'
              }}
            >
              {name}
            </button>
          </>
        )
      }
    },
    {
      title: 'No. of Products',
      width: 250,
      dataIndex: 'noOfProducts',
      render: (value: string) => {
        return (
          <>
            <span
              className="text-secondary font-xs"
              style={{
                fontWeight: 400
              }}
            >
              {value}
            </span>
          </>
        )
      }
    },
    {
      title: 'Availability',
      width: 150,
      dataIndex: 'availability',
      render: (value: string) => {
        return (
          <>
            <button
              type="button"
              className="font-xs text-primary-blue_dark_1"
              style={{
                fontWeight: 400
              }}
            >
              {value}
            </button>
          </>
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
                    <Link
                      passHref
                      href={'/collection/edit?uuid=' + record.uuid}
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
                    <i className="fa fa-ellipsis-h" aria-hidden="true" />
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
    <div className="bg-white">
      <TableRender
        title="All Collections"
        render={({ rowSelection }) => {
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

export default TableList
