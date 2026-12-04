import AppIcon from '@/components/Common/AppIcon'
import { Dropdown } from 'antd'
import { Key } from 'react'

import type { CustomerDataType } from './customerList.types'

interface CustomersSelectAllDropdownProps {
  dataSource: CustomerDataType[]
  setDataSource: (data: CustomerDataType[]) => void
  selectedRowKeys: Key[]
  setSelectedRowKeys: (keys: Key[]) => void
}

export const CustomersSelectAllDropdown = ({
  dataSource,
  setDataSource,
  selectedRowKeys,
  setSelectedRowKeys
}: CustomersSelectAllDropdownProps) => {
  return (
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
              <span className="ml-2">Send email to all</span>
            </button>
            <button
              className="cm__table__dropdown__item"
              onClick={() => {
                if (selectedRowKeys.length > 0) {
                  const newData = dataSource.filter(
                    (item) => selectedRowKeys.includes(item.id) === false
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
  )
}

interface CustomerRowActionsProps {
  record: CustomerDataType
  handleDelete: (uuid: string) => void
}

export const CustomerRowActions = ({
  record,
  handleDelete
}: CustomerRowActionsProps) => {
  return (
    <div className="text-center ">
      <Dropdown
        trigger={['click']}
        popupRender={() => (
          <>
            <div className="cm__table__dropdown" key="dropdown">
              <button
                className="cm__table__dropdown__item"
                onClick={() => handleDelete(record.uuid)}
              >
                <AppIcon
                  name="delete"
                  alt="Delete"
                  height={16}
                  width={16}
                  style={{ objectFit: 'contain' }}
                />
                <span className="ml-2">Remove Selected</span>
              </button>
              <button className="cm__table__dropdown__item">
                <AppIcon
                  name="mail"
                  alt="Mail"
                  height={16}
                  width={16}
                  style={{ objectFit: 'contain' }}
                />
                <span className="ml-2">Send email to all</span>
              </button>
            </div>
          </>
        )}
        placement="bottom"
      >
        <div className="flex relative items-center">
          <div className="cm__table__action__icons cm__table__action__icons__mail">
            <div className="mr-5">
              <AppIcon
                name="mail"
                alt="Mail"
                height={16}
                width={16}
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
