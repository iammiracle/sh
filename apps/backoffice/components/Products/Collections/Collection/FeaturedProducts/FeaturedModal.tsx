import React from 'react'

import { closeCollectionProductModal } from '@/redux/collections/collections.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { Modal } from 'antd'
import AppIcon from '@/components/Common/AppIcon'
import FeaturedContainer from './Containers'

const FeaturedModal = () => {
  const { open } = useAppSelector(
    (state) => state.collections.collectionProductModal
  )
  const dispatch = useAppDispatch()
  return (
    <div>
      <Modal
        title={<h3 className="text-md font-bold pt-4">Assign products </h3>}
        open={open}
        centered={true}
        onCancel={() => {
          dispatch(closeCollectionProductModal())
        }}
        closeIcon={
          <button className="relative top-4 right-1">
            <AppIcon
              name="close"
              alt="Close"
              height={14}
              width={14}
            />
          </button>
        }
        className="personal__modal"
        width={600}
        styles={{ body: { minHeight: '300px' } }}
        footer={null}
      >
        <FeaturedContainer />
      </Modal>
    </div>
  )
}

export default FeaturedModal
