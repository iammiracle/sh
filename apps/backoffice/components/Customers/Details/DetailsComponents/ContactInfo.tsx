import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import Router from 'next/router'

import { IAddress } from '@/redux/constants'

dayjs.extend(relativeTime)

interface ContactInfoProps {
  firstName: string
  lastName: string
  email?: string
  dateJoined?: string
  phoneNumber?: string
  notes?: string
  primaryAddress: IAddress
}

const ContactInfo = ({
  firstName,
  lastName,
  email,
  dateJoined,
  phoneNumber,
  notes,
  primaryAddress
}: ContactInfoProps) => {
  return (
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
                {primaryAddress.zip +
                  ' ' +
                  (primaryAddress.street as string) +
                  ' ' +
                  primaryAddress.city +
                  ' ' +
                  primaryAddress.state +
                  ' ' +
                  primaryAddress.country}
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
  )
}

export default ContactInfo
