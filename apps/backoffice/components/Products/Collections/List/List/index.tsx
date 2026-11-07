import { useEffect, useState } from 'react'
import Header from './Header'
import TableList, { DataTypes } from './TableList'

interface CollectionsListProps {
  handleDelete: (uuid:string) => void
  data: DataTypes[]
}
const CollectionsList = ({ handleDelete, data }: CollectionsListProps) => {
  const [collections, setCollections] = useState<any[]>([])
  useEffect(() => {
    setCollections(data || [])
  }, [data])
  return (
    <div className="collections__list">
      <div className="pt-6">
        <Header />
      </div>

      <div className="w-full mt-5 bg-white">
        <TableList handleDelete={handleDelete} data={collections} />
      </div>
    </div>
  )
}

export default CollectionsList
