import Table, { ColumnsType } from 'antd/lib/table'

import { useEffect, useState } from 'react'
import TableRender from '@/components/Common/Tables/TableRender'
import { useAppSelector } from '@/redux/hooks/hooks'
import { Order } from '@/redux/customers/customers.reducer'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'

dayjs.extend(relativeTime)

const columns: ColumnsType<Order> = [
  {
    title: <span className="relative -left-5">Order ID</span>,
    dataIndex: 'id',
    width: 100,
    render: (id: string) => {
      return (
        <button
          type="button"
          className="font-base text-primary-blue_dark_1 ml-3 z-50 relative -left-[30px]"
        >
          #{id.slice(0, 10)}
        </button>
      )
    }
  },
  {
    title: 'Items',
    dataIndex: 'items',
    width: 100,
    render: (purchased) => {
      return (
        <span className="text-primary-blue_dark_1 font-base ml-1">
          {purchased > 1 ? `${purchased} items` : `${purchased} item`}
        </span>
      )
    }
  },
  {
    title: 'Ordered Date',
    dataIndex: 'orderDate',
    width: 100,
    render: (date) => {
      return (
        <>
          <div className="flex items-center">
            <span className="text-secondary font-base ml-1">
              {dayjs(date).fromNow().toString()}
            </span>
          </div>
        </>
      )
    }
  },
  {
    title: 'Total',
    dataIndex: 'total',
    width: 110,
    render: (price) => {
      return (
        <>
          <span
            className="font-xs text-primary-blue_dark_1"
            style={{
              fontWeight: 500
            }}
          >
            ₦ {price}
          </span>
        </>
      )
    }
  },
  {
    title: 'Status',
    dataIndex: 'status',
    width: 110,
    render: (status) => {
      const formattedStatus = status?.toLowerCase()
      let color = 'text-primary-green_dark_1 bg-green-100'

      if (formattedStatus === 'available') {
        color = 'text-primary-green_dark_1 bg-green-100'
      } else if (formattedStatus === 'completed') {
        color = 'text-primary-green-500 bg-blue-100'
      } else if (formattedStatus === 'canceled') {
        color = 'text-primary-danger bg-red-100'
      } else if (formattedStatus === 'due') {
        color = 'text-yellow-500 bg-yellow-100'
      } else {
        color = 'text-primary-blue_light_3 bg-blue-100'
      }

      return (
        <span
          className={`${color} font-xs py-[3px] px-[7px] rounded-md inline-block text-center`}
          style={{
            minWidth: '80px',
            fontSize: '12px'
          }}
        >
          {status}
        </span>
      )
    }
  },
  {
    title: <span className="relative left-4">Payment Method</span>,
    dataIndex: 'paymentMethod',
    width: 120,
    className: 'text-center',
    render: (payment: string) => (
      <span className="text-secondary">{payment}</span>
    )
  },
  {
    title: '',
    key: 'operation',
    width: 50,
    className: 'bg-white'
  }
]

const OrderTable = () => {
  const [dataSource, setDatasource] = useState<Order[]>([])
  const { orders } = useAppSelector((state) => state.customers.customer)
  useEffect(() => {
    if (orders) {
      setDatasource(orders)
    }
  }, [orders])

  return (
    <div className="customers__order__table mt-5 cm-border">
      <TableRender
        title="Customer Order"
        showFilters={false}
        render={({ rowSelection }) => {
          return (
            <Table
              rowSelection={rowSelection}
              className="cm__table__nohover"
              columns={columns}
              rowKey="orderID"
              dataSource={dataSource}
              scroll={{ x: 985 }}
              pagination={{
                total: Math.floor(dataSource.length * 4),
                showSizeChanger: false,
                pageSize: 10,
                position: ['bottomLeft'],
                className: 'cm__table__pagination pl-2',
                itemRender: (_, type, originalElement) => {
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

export default OrderTable
