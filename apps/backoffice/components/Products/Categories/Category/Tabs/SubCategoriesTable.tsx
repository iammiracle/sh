import React, { useEffect, useState } from 'react'
import { Table } from 'antd'
import type { ColumnsType } from 'antd/lib/table'
import Link from 'next/link'

const columns: ColumnsType<any[]> = [
  {
    title: 'Category Name',
    dataIndex: 'categoryName',
    render: (value, record: any) => {
      return (
        <Link passHref href={'/products/categories/edit?id=' + record.id}>
          <button type="button">{value}</button>
        </Link>
      )
    }
  },
  {
    title: 'Subcategory',
    dataIndex: 'subCategory'
  },
  {
    title: 'No. of Products',
    dataIndex: 'noOfProducts',
    sortDirections: ['descend'],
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

interface SubCategoriesTableProps {
  subcategories: {
    id: string
    categoryName: string
    subCategory: number
    noOfProducts: number
  }[]
}

const SubCategoriesTable = ({ subcategories }: SubCategoriesTableProps) => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])
  const [dataSource, setDataSource] = useState<any[]>(subcategories)

  useEffect(() => {
    setDataSource(subcategories)
  }, [subcategories])

  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys)
  }

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange
  }

  return (
    <div className="edit__subcategory__table cm-border">
      <header className="edit__subcategory__header mb-4 px-7">
        <h3 className="edit__subcategory__heading">Subcategories</h3>
        <button className="font-xs text-primary-blue_dark_2 text-right">
          <i className="fa fa-plus mr-2" aria-hidden="true" />
          <span>Create Subcategory</span>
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

export default SubCategoriesTable
