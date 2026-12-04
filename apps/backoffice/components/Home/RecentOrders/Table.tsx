import { Key, useMemo, useState } from 'react'
import { Table } from 'antd'
import dayjs from 'dayjs'
import { columns } from './columns'
import { getOperationsColumn } from './OperationsColumn'
import { useDeleteOrder, useFetchOrders } from '@/hooks/orders/sales'
import type { DataType } from './types'

export type { DataType } from './types'

const RECENT_ORDERS = 5

const OrdersTable = () => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<Key[]>([])
  const { loading, data } = useFetchOrders()
  const { handleDeleteFunc } = useDeleteOrder()

  const dataSource: DataType[] = useMemo(
    () =>
      (data?.allOrders ?? []).slice(0, RECENT_ORDERS).map((order) => ({
        uuid: order.uuid,
        orderID: order.number,
        currency: order.currency,
        fullName: order.customer
          ? `${order.customer.firstName} ${order.customer.lastName}`
          : 'Guest',
        firstName: order.customer?.firstName ?? '',
        lastName: order.customer?.lastName ?? '',
        purchased: order.lines?.length ?? 0,
        date: order.updatedAt ? dayjs(order.updatedAt).format('DD/MM/YYYY') : '',
        price: order.totalPrice,
        status: order.status
      })),
    [data]
  )

  const onSelectChange = (newSelectedRowKeys: Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys)
  }

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange
  }

  const handleDeleteOrder = (uuid: string) => {
    void handleDeleteFunc(uuid)
  }

  return (
    <div className="mt-3 recent__orders__table">
      <Table
        rowSelection={rowSelection}
        columns={[...columns, getOperationsColumn(handleDeleteOrder)]}
        rowKey="uuid"
        dataSource={dataSource}
        loading={loading}
        pagination={false}
        scroll={{ x: 975 }}
      />
    </div>
  )
}

export default OrdersTable
