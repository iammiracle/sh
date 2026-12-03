import type { ReactNode } from 'react'

export interface DataType {
  uuid: string

  fullName: string | ReactNode
  firstName: string
  lastName: string
  purchased: number
  date: string
  number: string
  price: number
  status: string
}

export interface SalesOrderProps {
  orders: DataType[]
  handleDelete: (uuid: string) => void
  handleUpdate: (uuid: string, cmd: 'packed' | 'shipped') => void
}
