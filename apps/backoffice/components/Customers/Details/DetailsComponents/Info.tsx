import { openCustomerDetailsAddressModal } from '@/redux/customers/customers.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import { useEffect, useState } from 'react'
import Router from 'next/router'

import AddressModal from './AddressModal'
import { IAddress } from '@/redux/constants'

dayjs.extend(relativeTime)

interface InfoProps {
  handleDelete: (uuid: string) => void
}

const Info = ({ handleDelete }: InfoProps) => {
  const dispatch = useAppDispatch()
  const {
    firstName = '',
    lastName = '',
    email,
    dateJoined,
    phoneNumber,
    notes,
    addresses
  } = useAppSelector((state) => state.customers.customer)

  /**
   * Filter primary address
   */

  const [address, setAddress] = useState<{
    addresses: IAddress[]
    primaryAddress: IAddress
  }>({
    addresses: [],
    primaryAddress: {
      city: '',
      zip: '',
      country: '',
      state: '',
      addressUUID: '',
      type: '',
      street: ''
    }
  })
  useEffect(() => {
    if (addresses) {
      const otherAddress = addresses.filter(
        (address) => address.type?.toLowerCase() !== 'billing'
      )
      const primary = addresses.filter(
        (address) => address.type?.toLowerCase() === 'billing'
      )

      setAddress({
        addresses: otherAddress,
        primaryAddress: primary[0]?.addressUUID
          ? primary[0]
          : {
              city: '',
              zip: '',
              country: '',
              state: '',
              addressUUID: '',
              type: '',
              street: ''
            }
      })
    }
  }, [addresses])

  return (
    <div className="customers__details__info w-full ">
      <div className="w-full md:w-[40%]">
        <div className="customers__info__profile cm-border">
          <span className="flex items-center">
            <h5 className="customers__info__profile__avatar customers__info__profile__avatar__dark ">
              {firstName[0]?.toUpperCase() + lastName[0]?.toUpperCase()}
            </h5>
            <span className="ml-3 text-primary-blue_dark_1 text-lg md:text-sm lg:text-md xl:text-lg font-semibold">
              {firstName + ' ' + lastName}
            </span>
          </span>
          <span>
            <button
              onClick={() => {
                Router.push(
                  '/customer/edit?uuid=' +
                    encodeURIComponent(Router.query.uuid as string)
                )
              }}
              className="rounded-3xl bg-primary-blue_light_2 border border-border font-normal p-1 px-4 text-sm "
            >
              EDIT
            </button>
          </span>
        </div>
        <div className="customers__info__data cm-border  mt-4">
          <div className="customers__info__body">
            <div className="flex items-center customers__info__heading mb-5">
              <span className=" ">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z"
                  />
                </svg>
              </span>
              <span className="ml-3 ">Contact Info</span>
            </div>
            <div className="flex flex-col mid:flex-row justify-between">
              <span className="w-[60%]">
                <p className="font-xs">EMAIL</p>
                <p className="font-xs customers__info__body__value">{email}</p>
              </span>
              <span className="w-[40%]  mt-6 mid:mt-0">
                <p className="font-xs">REGISTERED</p>
                <p className="font-xs customers__info__body__value">
                  {dayjs(dateJoined).fromNow()}
                </p>
              </span>
            </div>

            <div className="mt-6 flex  flex-col mid:flex-row justify-between">
              <span className="w-[60%]">
                <p className="font-xs">PRIMARY ADDRESS</p>

                <p className="font-xs customers__info__body__value">
                  {address.primaryAddress.zip +
                    ' ' +
                    (address.primaryAddress.street as string) +
                    ' ' +
                    address.primaryAddress.city +
                    ' ' +
                    address.primaryAddress.state +
                    ' ' +
                    address.primaryAddress.country}
                </p>
              </span>
              <span className="w-[40%] mt-6 mid:mt-0">
                <p className="font-xs">PHONE NUMBER</p>
                <p className="font-xs customers__info__body__value">
                  {phoneNumber}
                </p>
              </span>
            </div>
            <div className="mt-6 flex  flex-col mid:flex-row justify-between">
              <span>
                <p className="font-xs">NOTES</p>
                <p className="font-xs customers__info__body__value">
                  {notes || 'No notes yet'}
                </p>
              </span>
            </div>
          </div>
        </div>
      </div>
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
          {address.addresses &&
            [0, 1, 2].map((num, index) => {
              if (
                address.addresses[num] &&
                address.addresses[num].addressUUID
              ) {
                const addresss = address.addresses[num]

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

          {address.addresses.length < 3 && (
            <div
              onClick={() => dispatch(openCustomerDetailsAddressModal())}
              className="w-[30%] h-[250px] m-1 min-w-[150px] flex items-center min-h-[220px] justify-center  h-full relative py-4  bg-primary-blue_light_2 rounded-md outline-dashed  outline-1 outline-offset-1 outline-primary-grey hover:outline-primary-grey_light hover:cursor-pointer"
            >
              <i className="fa fa-plus mr-2" aria-hidden="true" />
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
    </div>
  )
}

export default Info
