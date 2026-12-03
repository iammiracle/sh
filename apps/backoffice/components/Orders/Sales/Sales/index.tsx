import Table from 'antd/lib/table'
import TableRender from '@/components/Common/Tables/TableRender'
import Header from './Header'
import { getSalesColumns } from './columns'
import type { SalesOrderProps } from './types'

const SalesOrder = ({ orders, handleDelete, handleUpdate }: SalesOrderProps) => {
  /**
   * Set orders data
   */
  const dataSource = orders

  return (
    <div className=" pt-6 px-7 overflow-hidden">
      <Header />
      <TableRender
        title="All Orders"
        render={({ rowSelection }) => {
          const columns = getSalesColumns({ handleDelete, handleUpdate })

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
                      <button className=" cm__table__pagination__next">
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

export default SalesOrder
