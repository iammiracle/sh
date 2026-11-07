import React, { useEffect, useState } from 'react'
import { Table } from 'antd'
import type { ColumnsType } from 'antd/lib/table'
import Image from 'next/image'
import Router from 'next/router'
import { useAppSelector } from '@/redux/hooks/hooks'

type DataTypes = {
  id: string
  name: string
  uuid: string
}

const columns: ColumnsType<DataTypes> = [
  {
    title: 'Product',
    dataIndex: 'name',
    render: (name, record: any) => {
      return (
        <>
          <button
            onClick={() => {
              Router.push('/product/edit?uuid=' + record.uuid)
            }}
            type="button"
          >
            {name}
          </button>
        </>
      )
    }
  }
]

const ProductTable = () => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])
  const [dataSource, setDataSource] = useState<any[]>([])

  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys)
  }

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange
  }

  /**
   *
   * Set products
   */
  const { collectionProducts } = useAppSelector(
    (state) => state.collections.collectionProducts
  )

  useEffect(() => {
    setDataSource(
      collectionProducts.map((prod) => ({
        id: '',
        name: 'name',
        uuid: prod.uuid
      }))
    )
  }, [collectionProducts])

  return (
    <div className="collections__product__table">
      <Table
        rowSelection={rowSelection}
        columns={[
          ...columns,
          {
            title: 'Actions',
            width: 90,
            render: (_, record) => {
              return (
                <div className="text-center flex gap-3 items-center justify-center">
                  <button
                    className="hover:opacity-80 h-full flex items-center"
                    onClick={() => {
                      Router.push('/product/edit?uuid=' + record.uuid)
                    }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="w-5 h-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                      />
                    </svg>
                  </button>

                  <button
                    className="hover:opacity-80 h-full flex items-center"
                    onClick={() => console.log(record.id)}
                  >
                    <Image
                      src="/store/static-assets/icons/delete-light.png"
                      alt="Delete"
                      height={16}
                      width={16}
                      style={{ objectFit: 'contain' }}
                    />
                  </button>
                </div>
              )
            }
          }
        ]}
        dataSource={dataSource}
        scroll={{ x: 570 }}
        pagination={false}
      />
    </div>
  )
}

export default ProductTable
