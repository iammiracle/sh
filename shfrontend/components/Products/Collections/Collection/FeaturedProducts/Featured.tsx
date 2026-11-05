import { openCollectionProductModal } from '@/redux/collections/collections.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import React from 'react'
import ProductTable from '../ProductTable'
import FeaturedModal from './FeaturedModal'
const Featured = () => {
  const id = useAppSelector((state) => state.collections.collection.id)
  const dispatch = useAppDispatch()
  return (
    <div className="collections__featured mt-4">
      <header className="collections__featured__header mb-7">
        <h3 className="collections__featured__heading">
          Products in Collection
        </h3>
        <button
          onClick={() =>
            dispatch(
              openCollectionProductModal({
                collectionId: id as string
              })
            )
          }
          className="collections__featured__assign__btn"
        >
          Assign Product
        </button>
      </header>
      <FeaturedModal />
      <ProductTable />
    </div>
  )
}

export default Featured
