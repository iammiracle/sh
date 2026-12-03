import Table from 'antd/lib/table'
import Header from './Header'

import { useEffect, useState } from 'react'
import TableRender from '@/components/Common/Tables/TableRender'
import { getCustomerColumns } from './customerColumns'
import type { CustomerDataType } from './customerList.types'

interface CustomersListProps {
  customers: CustomerDataType[]
  handleDelete: (uuid: string) => void
}

const CustomersList = ({ customers, handleDelete }: CustomersListProps) => {
  const [dataSource, setDataSource] = useState<CustomerDataType[]>([])
  useEffect(() => {
    setDataSource(customers || [])
  }, [customers])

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
