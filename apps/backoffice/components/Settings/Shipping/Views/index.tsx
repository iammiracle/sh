import React from 'react'
import ShippingModalContainer from '../Containers/ShippingModalContainer'
import ShippingTableContainer from '../Containers/ShippingTableContainer'
import Header from './Header'

interface Props {
  handleOpenModal: () => void
}

const Shipping = ({ handleOpenModal }: Props) => {
  return (
    <div className="pt-6 px-7 overflow-hidden">
      <Header handleOpenModal={handleOpenModal} />
      <ShippingTableContainer />
      <div className="shipping__modal__container">
        {<ShippingModalContainer />}
      </div>
    </div>
  )
}

export default Shipping
