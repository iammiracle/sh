import type { ColumnsType } from 'antd/lib/table'
import Router from 'next/router'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import { Key } from 'react'

import type { CustomerDataType } from './customerList.types'
import {
  CustomerRowActions,
  CustomersSelectAllDropdown
} from './CustomerTableDropdowns'

dayjs.extend(relativeTime)

interface CustomerColumnsParams {
  dataSource: CustomerDataType[]
  setDataSource: (data: CustomerDataType[]) => void
  selectedRowKeys: Key[]
  setSelectedRowKeys: (keys: Key[]) => void
  handleDelete: (uuid: string) => void
}

export const getCustomerColumns = ({
  dataSource,
  setDataSource,
  selectedRowKeys,
  setSelectedRowKeys,
  handleDelete
}: CustomerColumnsParams): ColumnsType<CustomerDataType> => [
  {
    title: 'Customer Name',
    dataIndex: 'fullName',
    width: 200,
    render: (fullName, record) => {
      return (
        <>
          <div className="cm__table__info">
            <div className="cm__table__name">
              {record.firstName?.substring(0, 1)}
              {record.lastName?.substring(0, 1)}
            </div>
            <div>
              <button
                type="button"
                className="font-base text-primary-blue_dark_1 ml-3"
                style={{
                  fontWeight: 400
                }}
                onClick={() =>
                  Router.push(
                    '/customer/details?uuid=' +
                      encodeURIComponent(record.uuid)
                  )
                }
              >
                {fullName}
              </button>
              <span
                className="text-secondary font-xs ml-3 -mt-[3px] block"
                style={{
                  fontSize: '11.5px',
                  textTransform: 'lowercase'
                }}
              >
                {record.email}
              </span>
            </div>
          </div>
        </>
      )
    }
  },
  {
    title: 'Country',
    dataIndex: 'country',
    width: 150,
    render: (country) => {
      return (
        <span className="text-secondary font-base ml-1 capitalize">
          {country}
        </span>
      )
    }
  },
  {
    title: 'Phone',
    dataIndex: 'phone',
    width: 150,
    render: (phone) => {
      return <span className="text-secondary font-base ml-1">{phone}</span>
    }
  },
  {
    title: 'Spent',
    dataIndex: 'price',
    width: 135,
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
    title: 'Last Order',
    dataIndex: 'lastOrder',
    width: 135,
    render: (lastOrder: string) => {
      return (
        <>
          <div className="flex items-center">
            <span className="text-secondary font-base ml-1">
              {lastOrder !== 'Unknown'
                ? dayjs(lastOrder).fromNow().toString()
                : 'Unknown'}
            </span>
          </div>
        </>
      )
    }
  },
  {
    title: (
      <CustomersSelectAllDropdown
        dataSource={dataSource}
        setDataSource={setDataSource}
        selectedRowKeys={selectedRowKeys}
        setSelectedRowKeys={setSelectedRowKeys}
      />
    ),
    key: 'operation',
    width: 98,
    className: 'cm__table__action',
    render: (_, record) => {
      return <CustomerRowActions record={record} handleDelete={handleDelete} />
    }
  }
]
