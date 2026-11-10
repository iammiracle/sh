import { Dispatch, FC, Key, ReactNode, useState } from 'react'
import TableHeader from './TableHeader'

type RenderProps = {
  rowSelection: {
    selectedRowKeys: Key[]
    onChange: (newSelectedRowKeys: Key[]) => void
  }
  selectedRowKeys: Key[]
  setSelectedRowKeys: Dispatch<Key[]>
}

type Props = {
  render: ({
    rowSelection,
    selectedRowKeys,
    setSelectedRowKeys
  }: RenderProps) => ReactNode
  title: string
  showFilters?: boolean
  showSearch?: boolean
  showSort?: boolean
}
const TableRender: FC<Props> = ({
  render,
  title,
  showFilters = true,
  showSearch = true,
  showSort = true
}) => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<Key[]>([])

  const onSelectChange = (newSelectedRowKeys: Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys)
  }

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange
  }

  return (
    <div className="cm__table">
      <TableHeader
        headerTitle={title}
        showFilters={showFilters}
        showSearch={showSearch}
        showSort={showSort}
      />
      {render({ rowSelection, selectedRowKeys, setSelectedRowKeys })}
    </div>
  )
}

export default TableRender
