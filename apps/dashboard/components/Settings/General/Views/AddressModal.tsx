import Modal from 'antd/lib/modal/Modal'
import React  from 'react'
import StoreAddress from '../../General-disabled/General/StoreAddress'

interface Props {
  open: boolean
  setOpen: () => void
}
const AddressModal = ({ open, setOpen }: Props) => {
  return (
    <Modal visible={open} onCancel={setOpen} centered={true} width={600}>
      <StoreAddress />
    </Modal>
  )
}

export default AddressModal
