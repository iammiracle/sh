import Table from 'antd/lib/table'
import Header from './Header'

import { useState } from 'react'
import TableRender from '@/components/Common/Tables/TableRender'
import { getCustomerColumns } from './customerColumns'
import type { CustomerDataType } from './customerList.types'

interface CustomersListProps {
  customers: CustomerDataType[]
  handleDelete: (uuid: string) => void
}

const CustomersList = ({ customers, handleDelete }: CustomersListProps) => {
  /**
   * Local row removals apply until the `customers` prop identity changes,
   * matching the previous effect that copied each new prop value into state.
   */
  const [localRows, setLocalRows] = useState<{
    source: CustomerDataType[]
    data: CustomerDataType[]
  } | null>(null)
  const dataSource =
    localRows && localRows.source === customers
      ? localRows.data
      : customers || []
  const setDataSource = (data: CustomerDataType[]) =>
    setLocalRows({ source: customers, data })

  return (
    <div className="pt-6 px-7 overflow-hidden">
      <Header />
      <TableRender
        title="All Customers"
        render={({ rowSelection, selectedRowKeys, setSelectedRowKeys }) => {
          const columns = getCustomerColumns({
            dataSource,
            setDataSource,
            selectedRowKeys,
            setSelectedRowKeys,
            handleDelete
          })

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
                className: 'cm__table__pagination cm-border h-20',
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

export default CustomersList
