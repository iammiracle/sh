import React, { useState } from 'react'
import { Table } from 'antd'
import type { ColumnsType } from 'antd/lib/table'
import Link from 'next/link'
import AppIcon from '@/components/Common/AppIcon'

const columns: ColumnsType<SubCategory> = [
  {
    title: 'Category Name',
    dataIndex: 'categoryName',
    render: (value, record) => {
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
    sorter: (a, b) => a.noOfProducts - b.noOfProducts,
    render: (value) => {
      return (
        <>
          <span className="pl-4">{value}</span>
        </>
      )
    }
  }
]

interface SubCategory {
  id: string
  categoryName: string
  subCategory: number
  noOfProducts: number
}

interface SubCategoriesTableProps {
  subcategories: SubCategory[]
}

const SubCategoriesTable = ({ subcategories }: SubCategoriesTableProps) => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])
  const dataSource = subcategories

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
          <AppIcon name="plus" className="mr-2" />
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
