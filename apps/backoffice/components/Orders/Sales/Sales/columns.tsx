import type { ColumnsType } from 'antd/lib/table'
import Router from 'next/router'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import type { DataType, SalesOrderProps } from './types'
import { getSalesOperationsColumn } from './OperationsColumn'

dayjs.extend(relativeTime)

export const getSalesColumns = ({
  handleDelete,
  handleUpdate
}: Pick<
  SalesOrderProps,
  'handleDelete' | 'handleUpdate'
>): ColumnsType<DataType> => [
  {
    title: <span className="relative -left-2">Order ID</span>,
    dataIndex: 'uuid',
    width: 99,
    render: (uuid: string, record) => {
      return (
        <button
          type="button"
          className="font-base text-primary-blue_dark_1 ml-3 z-50 relative -left-[25px]"
          onClick={() =>
            Router.push('/order/details?uuid=' + encodeURIComponent(uuid))
          }
        >
          #{record.number}
        </button>
      )
    }
  },
  {
    title: 'Customer',
    dataIndex: 'fullName',
    width: 200,
    render: (fullName, record) => {
      return (
        <>
          <div className="cm__table__info relative -left-2">
            <div className="cm__table__name">
              {record.lastName?.substring(0, 1)}
              {record.firstName?.substring(0, 1)}
            </div>
            <button
              type="button"
              className="font-base text-primary-blue_dark_1 ml-3"
              style={{
                fontWeight: 400
              }}
              onClick={() =>
                Router.push(
                  '/order/details?uuid=' + encodeURIComponent(record.uuid)
                )
              }
            >
              {fullName}
            </button>
          </div>
        </>
      )
    }
  },
  {
    title: 'Purchased',
    dataIndex: 'purchased',
    width: 150,
    render: (purchased) => {
      return (
        <span className="text-secondary font-base ml-1">
          {purchased > 1 ? `${purchased} items` : `${purchased} item`}
        </span>
      )
    }
  },
  {
    title: 'Date',
    dataIndex: 'date',
    width: 150,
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
    dataIndex: 'price',
    width: 140,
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
    width: 120,
    render: (status) => {
      const formattedStatus = status.toLowerCase()
      let color = 'text-primary-green_dark_1 bg-green-100'

      if (formattedStatus === 'confirmed') {
        color = 'text-primary-green_dark_1 bg-green-100'
      } else if (formattedStatus === 'shipped') {
        color = 'text-purple-500 bg-purple-100'
      } else if (formattedStatus === 'cancelled') {
        color = 'text-primary-danger bg-red-100'
      } else if (formattedStatus === 'packed') {
        color = 'text-yellow-500 bg-yellow-100'
      } else if (formattedStatus === 'delivered') {
        color = 'text-orange-500 bg-orange-100'
      } else if (formattedStatus === 'returned') {
        color = 'text-violet-500 bg-violet-100'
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
  getSalesOperationsColumn({ handleDelete, handleUpdate })
]
