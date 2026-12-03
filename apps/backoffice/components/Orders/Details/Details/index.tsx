import { useAppSelector } from '@/redux/hooks/hooks'
import StatusContainer from '../Containers/statusContainer'
import Header from './Header'
import Items from './Items'

import Shipping from './Shipping'

const OrdersDetails = () => {
  const { products, totalPrice, customer, shippingAddress, orderNumber } =
    useAppSelector((state) => state.orders)

  return (
    <div className="mx-auto w-full">
      <div className="px-7 pt-6">
        <Header orderNumber={orderNumber || ''} />
      </div>
      <div className="flex flex-wrap  p-7">
        <div className="w-full xl:w-[75%]  mb-12 xl:mb-0 md:pr-7">
          <Items
            totalPrice={Number(totalPrice) || 0}
            products={products.map((product) => ({
              id: product.id,
              image: product.imageUrl,
              name: product.name,
              price: product.price,
              quantity: product.quantity
            }))}
            shippingCost={240}
            taxFee={120}
          />
          <Shipping
            city={shippingAddress?.city || ''}
            country={shippingAddress?.country || ''}
            email={shippingAddress?.email || ''}
            firstName={customer?.firstName || ''}
            lastName={customer?.lastName || ''}
            phoneNumber={customer?.phoneNumber || ''}
            postalCode={shippingAddress?.zip || ''}
            state={shippingAddress?.state || ''}
            streetAddress={shippingAddress?.street || ''}
          />
        </div>
        <div className="w-full xl:w-[25%]">
          <div className="bg-white cm-border rounded-md base:pl-4">
            <StatusContainer />
          </div>
          {/* <div className="bg-white cm-border rounded-md base:pl-4 mt-5">
            <Partners imageUrl={partners?.imageUrl || '/store/static-assets/logo.png'} />
          </div> */}
        </div>
      </div>
    </div>
  )
}

export default OrdersDetails
