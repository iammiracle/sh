import React from 'react'

import { closeCollectionProductModal } from '@/redux/collections/collections.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { Modal } from 'antd'
import Image from 'next/image'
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
        visible={open}
        centered={true}
        onCancel={() => {
          dispatch(closeCollectionProductModal())
        }}
        closeIcon={
          <button className="relative top-4 right-1">
            <Image
              src="/store/static-assets/icons/close.png"
              alt="Close"
              height="14px"
              width="14px"
            />
          </button>
        }
        className="personal__modal"
        width={600}
        bodyStyle={{
          minHeight: '300px'
        }}
        footer={null}
      >
        <FeaturedContainer />
      </Modal>
    </div>
  )
}

export default FeaturedModal
