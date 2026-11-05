import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { closeProductVariantModal } from '@/redux/products/products.reducer'
import { Drawer } from 'antd'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import VariantsFormContainer from '../Containers/VariantsFormContainer'

const VariantModal = () => {
  const dispatch = useAppDispatch()
  const { open } = useAppSelector((state) => state.products.productVariantModal)
  const handleClose = () => {
    dispatch(closeProductVariantModal())
  }

  const [width, setWidth] = useState<number>(window.innerWidth)
  useEffect(() => {
    window.addEventListener('resize', () => {
      setWidth(window.innerWidth)
    })
    return window.removeEventListener('resize', () => {})
  }, [])

  return (
    <div>
      <Drawer
        title={<h3 className="text-md font-bold pt-4">Edit variants</h3>}
        visible={open}
        onClose={handleClose}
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
        className="variant__drawer"
        width={width < 500 ? width : 500}
        bodyStyle={{
          minHeight: '300px'
        }}
        footer={null}
      >
        <VariantsFormContainer />
      </Drawer>
    </div>
  )
}

export default VariantModal
