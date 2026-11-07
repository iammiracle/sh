import React, { useEffect, useState } from 'react'
import { Table } from 'antd'
import type { ColumnsType } from 'antd/lib/table'

interface ProductProps {
  id: string
  name: string
  categories: number
  noOfProducts: number
}

interface ProductTableProps {
  products: ProductProps[]
}

const columns: ColumnsType<any> = [
  {
    title: 'Product Name',
    dataIndex: 'name',
    render: (value) => {
      return (
        <>
          <button type="button">{value}</button>
        </>
      )
    }
  },
  {
    title: 'Subcategory',
    dataIndex: 'categories'
  },
  {
    title: 'No. of Products',
    dataIndex: 'noOfProducts',
    sortDirections: ['descend'],
    className: 'text-center',
    sorter: (a: any, b: any) => a.noOfProducts - b.noOfProducts,
    render: (value) => {
      return (
        <>
          <span className="pl-4">{value}</span>
        </>
      )
    }
  }
]

const ProductTable = ({ products }: ProductTableProps) => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])
  const [dataSource, setDataSource] = useState<ProductProps[]>([])

  useEffect(() => {
    setDataSource(products)
  }, [products])

  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys)
  }

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange
  }

  return (
    <div className="edit__product__table cm-border">
      <header className="edit__product__header mb-4 px-7">
        <h3 className="edit__product__heading">Products</h3>
        <button className="font-xs text-primary-blue_dark_2 text-right ">
          <i className="fa fa-plus mr-2" aria-hidden="true" />
          <span>Create Product</span>
        </button>
      </header>
      <Table
        rowSelection={rowSelection}
        columns={columns}
        dataSource={dataSource}
        className="edit__category__table"
        pagination={false}
        scroll={{ x: 500 }}
      />
    </div>
  )
}

export default ProductTable
