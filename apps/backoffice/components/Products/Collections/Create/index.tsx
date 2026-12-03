import { useCreateCollection } from '@/hooks/collections/create'
import { clearCollectionState } from '@/redux/collections/collections.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { useEffect } from 'react'
import Collection from '../Collection'

const CreateContainer = () => {
  const dispatch = useAppDispatch()
  const values = useAppSelector((state) => state.collections.editCollection)

  /**
   * Clear collection states on page load
   */
  useEffect(() => {
    dispatch(clearCollectionState())
  }, [dispatch])

  // Handle create collection
  const { handleCreateFunc, loading } = useCreateCollection()

  return (
    <Collection
      handleSave={handleCreateFunc}
      loading={loading || Object.keys(values).length === 0}
    />
  )
}

export default CreateContainer
