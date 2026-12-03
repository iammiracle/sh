import type { ColumnsType } from 'antd/lib/table'
import Image from 'next/image'
import Router from 'next/router'
import type { DataType } from './types'
import { getOperationsColumn, type OperationsColumnDeps } from './OperationsColumn'

export const getUserColumns = (
  deps: OperationsColumnDeps
): ColumnsType<DataType> => [
  {
    title: <span className="relative -left-2">User Name </span>,
    dataIndex: 'fullName',
    width: 220,
    render: (fullName: string, record) => {
      return (
        <>
          <div className="cm__table__info relative -left-4">
            <div className="cm__table__name">
              {record.lastName?.substring(0, 1)}
              {record.firstName?.substring(0, 1)}
            </div>
            <div>
              <button
                type="button"
                className="font-base text-primary-blue_dark_1 ml-3"
                style={{
                  fontWeight: 400,
                  left: 0
                }}
                onClick={() =>
                  Router.push(
                    '/user/details?id=' + encodeURIComponent(record.id)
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
    title: 'Phone',
    dataIndex: 'phone',
    width: 160,
    render: (phone: string) => {
      return (
        <span className="text-secondary font-base ml-1">{phone}</span>
      )
    }
  },
  {
    title: 'Verified',
    dataIndex: 'verified',
    width: 160,
    render: (verified: boolean) => {
      return (
        <div className="text-secondary font-base flex items-center">
          {verified && (
            <Image
              src="/store/static-assets/icons/check-success.png"
              alt="PhoneNumber Verified"
              height={13}
              width={13}
              style={{ objectFit: 'contain' }}
            />
          )}
          {!verified && (
            <Image
              src="/store/static-assets/icons/warn.png"
              alt="PhoneNumber Not Verified"
              height={13}
              width={13}
              style={{ objectFit: 'contain' }}
            />
          )}
          <span className="ml-2">PhoneNumber</span>
        </div>
      )
    }
  },
  {
    title: 'Last Login',
    dataIndex: 'lastLogin',
    width: 160,
    render: (lastLogin: string) => {
      return (
        <>
          <div className="flex items-center">
            <span className="text-secondary font-base ml-1">{lastLogin}</span>
          </div>
        </>
      )
    }
  },
  {
    title: 'Status',
    dataIndex: 'status',
    width: 160,
    render: (status: string) => {
      const formattedStatus = status.toLowerCase()
      let color = 'text-primary-green_dark_1 bg-green-100'

      if (formattedStatus === 'active') {
        color = 'text-primary-green_dark_1 bg-green-100'
      } else if (formattedStatus === 'inactive') {
        color = 'text-primary-green-500 bg-blue-100'
      } else if (formattedStatus === 'suspend') {
        color = 'text-primary-danger bg-red-100'
      } else if (formattedStatus === 'pending') {
        color = 'text-yellow-500 bg-yellow-100'
      } else {
        color = 'text-primary-blue_light_3 bg-blue-100'
      }

      return (
        <span
          className={`${color} font-xs p-1 px-2 rounded-md inline-block text-center`}
          style={{
            minWidth: '80px',
            fontSize: '13px'
          }}
        >
          {status}
        </span>
      )
    }
  },
  getOperationsColumn(deps)
]
