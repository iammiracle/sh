import TableRender from '@/components/Common/Tables/TableRender'
import Table from 'antd/lib/table'
import { useState } from 'react'
import Header from './Header'
import { getUserColumns } from './columns'
import type { DataType } from './types'

interface UserListProps {
  users: DataType[]
}

const UserList = ({ users }: UserListProps) => {
  /**
   * Local row removals apply until the `users` prop identity changes,
   * matching the previous effect that copied each new prop value into state.
   */
  const [localRows, setLocalRows] = useState<{
    source: DataType[]
    data: DataType[]
  } | null>(null)
  const dataSource = localRows && localRows.source === users ? localRows.data : users
  const setDataSource = (data: DataType[]) =>
    setLocalRows({ source: users, data })

  return (
    <div className="pt-6 px-7 overflow-hidden">
      <Header />
      <div className="bg-white">
        <TableRender
          title="All Users"
          render={({ rowSelection, selectedRowKeys, setSelectedRowKeys }) => {
            const columns = getUserColumns({
              dataSource,
              setDataSource,
              selectedRowKeys,
              setSelectedRowKeys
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
                  className: 'cm__table__pagination pl-2 py-5 pt-1',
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
    </div>
  )
}

export default UserList
