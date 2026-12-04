import { openCustomerDetailsAddressModal } from '@/redux/customers/customers.reducer'
import { useAppDispatch } from '@/redux/hooks/hooks'

import AddressModal from './AddressModal'
import { IAddress } from '@/redux/constants'
import AppIcon from '@/components/Common/AppIcon'

interface ShippingAddressesProps {
  addresses: IAddress[]
  handleDelete: (uuid: string) => void
}

const ShippingAddresses = ({
  addresses,
  handleDelete
}: ShippingAddressesProps) => {
  const dispatch = useAppDispatch()

  return (
    <div className="customers__info__address cm-border ">
      <div className="customers__info__heading pb-10 mb-7 md:mb-0 flex relative ">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-6 h-6 mr-3 ml-7"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
          />
        </svg>
        <span>Shipping Addresses</span>
        <div className="w-full absolute bottom-0  border-b border-bottom  "></div>
      </div>

      <div className="customers__address w-full px-7 h-full">
        {addresses &&
          [0, 1, 2].map((num, index) => {
            if (addresses[num] && addresses[num].addressUUID) {
              const addresss = addresses[num]

              return (
                <div
                  key={index}
                  className="w-[30%] flex flex-col justify-around min-w-[150px] m-1 h-[250px]  relative py-4  bg-primary-blue_light_2 rounded-md p-3"
                >
                  <span>
                    <p className="font-sm font-semibold">
                      Address #{index + 1}
                    </p>
                    <p className="font-xs customers__address__value">
                      {addresss.zip || 'Unknown'}
                    </p>
                    <p className="font-xs customers__address__value">
                      {addresss.street || 'Unknown'}
                    </p>{' '}
                    <p className="font-xs customers__address__value">
                      {addresss.city || 'Unknown'}
                    </p>
                    <p className="font-xs customers__address__value">
                      {addresss.state || 'Unknown'}
                    </p>
                    <p className="font-xs customers__address__value">
                      {addresss.country || 'Unknown'}
                    </p>
                  </span>
                  <span className="flex w-full  justify-between items-center mt-3">
                    <span className="hover:cursor-pointer flex items-center justify-around">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="w-5 h-5"
                        onClick={() => {
                          dispatch(openCustomerDetailsAddressModal(addresss))
                        }}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125"
                        />
                      </svg>
                    </span>
                    <span className="hover:cursor-pointer flex items-center justify-around">
                      <svg
                        onClick={() => {
                          handleDelete(addresss.addressUUID as string)
                        }}
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="w-5 h-5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                        />
                      </svg>
                    </span>
                  </span>
                </div>
              )
            }
            return <></>
          })}

        {addresses.length < 3 && (
          <div
            onClick={() => dispatch(openCustomerDetailsAddressModal())}
            className="w-[30%] m-1 min-w-[150px] flex items-center min-h-[220px] justify-center h-full relative py-4  bg-primary-blue_light_2 rounded-md outline-dashed  outline-1 outline-offset-1 outline-primary-grey hover:outline-primary-grey_light hover:cursor-pointer"
          >
            <AppIcon name="plus" className="mr-2" />
            <span>New Address</span>
          </div>
        )}
      </div>
      <div>
        <span>
          <AddressModal />
        </span>
      </div>
    </div>
  )
}

export default ShippingAddresses
