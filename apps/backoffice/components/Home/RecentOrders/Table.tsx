import { Key, useState } from 'react'
import { Table } from 'antd'
import { columns } from './columns'
import { getOperationsColumn } from './OperationsColumn'
import { data } from './data'
import type { DataType } from './types'

export type { DataType } from './types'

const OrdersTable = () => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<Key[]>([])
  const [dataSource, setDataSource] = useState<DataType[]>(data)

  const onSelectChange = (newSelectedRowKeys: Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys)
  }

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange
  }

  const handleDeleteOrder = (orderID: string | number) => {
    const newData = dataSource.filter(
      (item: DataType) => item.orderID !== orderID
    )
    setDataSource(newData)
  }

  return (
    <div className="mt-3 recent__orders__table">
      <Table
        rowSelection={rowSelection}
        columns={[...columns, getOperationsColumn(handleDeleteOrder)]}
        rowKey="orderID"
        dataSource={dataSource}
        pagination={false}
        scroll={{ x: 975 }}
      />
    </div>
  )
}

export default OrdersTable
