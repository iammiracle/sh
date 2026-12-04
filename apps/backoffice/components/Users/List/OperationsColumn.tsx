import type { Dispatch, Key } from 'react'
import type { ColumnsType } from 'antd/lib/table'
import { Dropdown } from 'antd'
import AppIcon from '@/components/Common/AppIcon'
import Router from 'next/router'
import type { DataType } from './types'

export interface OperationsColumnDeps {
  dataSource: DataType[]
  setDataSource: (data: DataType[]) => void
  selectedRowKeys: Key[]
  setSelectedRowKeys: Dispatch<Key[]>
}

export const getOperationsColumn = ({
  dataSource,
  setDataSource,
  selectedRowKeys,
  setSelectedRowKeys
}: OperationsColumnDeps): ColumnsType<DataType>[number] => ({
  title: (
    <Dropdown
      trigger={['click']}
      popupRender={() => (
        <>
          <div className="cm__table__dropdown" key="dropdown">
            <button className="cm__table__dropdown__item">
              <AppIcon
                name="mail"
                alt="Send Email"
                height={16}
                width={16}
                style={{ objectFit: 'contain' }}
              />
              <span className="ml-2">Send Email</span>
            </button>
            <button className="cm__table__dropdown__item">
              <AppIcon
                name="suspend"
                alt="Suspend"
                height={13}
                width={13}
                style={{ objectFit: 'contain' }}
              />
              <span className="ml-2">Suspend User</span>
            </button>
            <button
              className="cm__table__dropdown__item"
              onClick={() => {
                if (selectedRowKeys.length > 0) {
                  const newData = dataSource.filter(
                    (item) =>
                      selectedRowKeys.includes(item.orderID as string) === false
                  )
                  setDataSource(newData)
                  setSelectedRowKeys([])
                }
              }}
            >
              <AppIcon
                name="delete"
                alt="Remove"
                height={16}
                width={16}
                style={{ objectFit: 'contain' }}
              />
              <span className="ml-2">Remove Selected</span>
            </button>
          </div>
        </>
      )}
      placement="bottom"
    >
      <div className="flex relative items-center">
        <div className="mb-1 relative  -right-[35px]">
          <button className="text-secondary ">
            <AppIcon name="more" />
          </button>
        </div>
      </div>
    </Dropdown>
  ),
  key: 'operation',
  width: 98,
  className: 'cm__table__action',
  render: (_, record) => {
    return (
      <div className="text-center">
        <Dropdown
          trigger={['click']}
          popupRender={() => (
            <>
              <div className="cm__table__dropdown" key="dropdown">
                <button
                  className="cm__table__dropdown__item"
                  onClick={() =>
                    Router.push(
                      '/user/details?id= ' +
                        encodeURIComponent(record.orderID as string)
                    )
                  }
                >
                  <AppIcon
                    name="eye"
                    alt="View"
                    height={16}
                    width={16}
                    style={{ objectFit: 'contain' }}
                  />
                  <span className="ml-2">View Details</span>
                </button>
                <button className="cm__table__dropdown__item">
                  <AppIcon
                    name="reload"
                    alt="Reset"
                    height={16}
                    width={16}
                    style={{ objectFit: 'contain' }}
                  />
                  <span className="ml-2">Reset Password</span>
                </button>
                <button className="cm__table__dropdown__item">
                  <AppIcon
                    name="suspend"
                    alt="Suspend"
                    height={13}
                    width={13}
                    style={{ objectFit: 'contain' }}
                  />
                  <span className="ml-2">Suspend User</span>
                </button>
              </div>
            </>
          )}
          placement="bottom"
        >
          <div className="flex relative items-center">
            <div className="cm__table__action__icons cm__table__action__icons__view">
              <div className="mr-5">
                <AppIcon
                  name="mail"
                  alt="Mail"
                  height={16}
                  width={16}
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <div>
                <AppIcon
                  name="suspend"
                  alt="Suspend"
                  height={13}
                  width={13}
                  style={{ objectFit: 'contain' }}
                />
              </div>
            </div>
            <div className="mb-1 relative  -right-[35px]">
              <button className="text-secondary ">
                <AppIcon name="more" />
              </button>
            </div>
          </div>
        </Dropdown>
      </div>
    )
  }
})
