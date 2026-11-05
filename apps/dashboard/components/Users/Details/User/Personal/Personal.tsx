import { useEffect, useState } from 'react'
import Image from 'next/image'
import PersonalModal from './PersonalModal'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import getLanguagesTimezonesCountries from '@/utils/timezonesCountriesLanguages'
import { handleUserModal } from '@/redux/users/users.reducer'

interface PersonalProps {
  handleUpdate: () => void
  handleCancel: () => void
  loading: boolean
  userData: {
    firstName: string
    lastName: string
    email: string

    phoneNumber: string
    country: string
    language: string
    displayName: string
    timezone: string
    state: string
    street: string
    city: string
  }
}
const Personal = ({
  handleCancel,
  handleUpdate,
  userData,
  loading
}: PersonalProps) => {
  const { showModal } = useAppSelector((state) => state.users)
  const dispatch = useAppDispatch()

  /**
   * Get language
   */
  const [language, setLanguage] = useState<string>('')
  const { languages } = useAppSelector((state) => state.config)
  useEffect(() => {
    if (userData.language && languages.length > 0) {
      const index = languages.findIndex(
        (lang) => lang.value === userData.language
      )
      setLanguage(languages[index].label)
    }
    if (languages.length === 0) {
      getLanguagesTimezonesCountries()
    }
  }, [userData.language, languages])

  /**
   * Format country
   */
  const countries = useAppSelector((state) => state.config.countries)
  const [formattedCountry, setFormattedCountry] = useState<string>('')
  useEffect(() => {
    const country = userData.country
    if (country && country.length > 0) {
      const index = countries.findIndex((value) => value.code === country)
      setFormattedCountry(countries[index]?.name || country)
    }
  }, [userData.country])
  return (
    <>
      <PersonalModal
        loading={loading}
        visible={showModal}
        handleClose={() => {
          dispatch(handleUserModal(false))
        }}
        handleCancel={handleCancel}
        handleUpdate={handleUpdate}
      />
      <div className="user__personal cm-border-left">
        <div className="relative">
          <h4
            className="text-md font-bold"
            style={{
              color: '#1B1B1B'
            }}
          >
            Personal Information
          </h4>
          <p className="font-xs">
            View your personal information used in Hustle Dashboard
          </p>
        </div>

        <div className="user__personal__content mt-6">
          <header className="flex items-center justify-between">
            <h6
              className="font-xs"
              style={{
                fontSize: '11.6px',
                color: '#848B95'
              }}
            >
              BASIC INFO
            </h6>
            <div className="user__personal__icon">
              <button
                onClick={() => {
                  dispatch(handleUserModal(true))
                }}
              >
                <Image
                  src="/store/static-assets/icons/pen.png"
                  alt="Edit User"
                  height="14px"
                  width="14px"
                />
              </button>
            </div>
          </header>

          <div className="user__personal__body mt-6 pl-4">
            <div className="user__personal__item">
              <h6 className="font-xs">Full Name</h6>
              <h5
                className="font-base"
                style={{
                  color: '#414141'
                }}
              >
                {userData.firstName + ' ' + userData.lastName}
              </h5>
            </div>
            <div className="user__personal__item">
              <h6>Display Name</h6>
              <h5
                className="font-base"
                style={{
                  color: '#414141'
                }}
              >
                {userData.displayName}
              </h5>
            </div>
            <div className="user__personal__item">
              <h6>Email</h6>
              <h5
                className="font-base"
                style={{
                  color: '#414141'
                }}
              >
                {userData.email}
              </h5>
            </div>
            <div className="user__personal__item">
              <h6>Phone Number</h6>
              <h5
                className="font-base"
                style={{
                  color: '#414141'
                }}
              >
                {userData.phoneNumber}
              </h5>
            </div>
            {/* Temporarily disable dob */}
            {/* <div className="user__personal__item">
              <h6>Date of Birth</h6>
              <h5
                className="font-base"
                style={{
                  color: '#414141'
                }}
              >
                {userData.dob}
              </h5>
            </div> */}
            <div className="user__personal__item">
              <h6>Address</h6>
              <h5
                className="font-base"
                style={{
                  color: '#414141'
                }}
              >
                {userData.street +
                  ' ' +
                  ' ' +
                  userData.state +
                  (formattedCountry && ', ') +
                  formattedCountry}
              </h5>
            </div>
          </div>

          <header className="flex items-center justify-between mt-10">
            <h6
              className="font-xs"
              style={{
                fontSize: '11.6px',
                color: '#848B95'
              }}
            >
              PREFERENCES
            </h6>
            <div className="user__personal__icon">
              <button
                onClick={() => {
                  dispatch(handleUserModal(true))
                }}
              >
                <Image
                  src="/store/static-assets/icons/pen.png"
                  alt="Edit User"
                  height="14px"
                  width="14px"
                />
              </button>
            </div>
          </header>

          <div className="user__personal__body mt-6 pl-4">
            <div className="user__personal__item">
              <h6 className="font-xs">Language</h6>
              <h5
                className="font-base"
                style={{
                  color: '#414141'
                }}
              >
                {language}
              </h5>
            </div>
            <div className="user__personal__item">
              <h6 className="font-xs">Date Format</h6>
              <h5
                className="font-base"
                style={{
                  color: '#414141'
                }}
              >
                MM,DD,YYYY
              </h5>
            </div>
            <div className="user__personal__item">
              <h6 className="font-xs">Timezone</h6>
              <h5
                className="font-base"
                style={{
                  color: '#414141'
                }}
              >
                {userData.timezone}
              </h5>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Personal
