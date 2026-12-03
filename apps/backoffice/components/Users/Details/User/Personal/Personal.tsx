import { useEffect, useState } from 'react'
import PersonalModal from './PersonalModal'
import PersonalBasicInfo from './PersonalBasicInfo'
import PersonalPreferences from './PersonalPreferences'
import { PersonalUserData } from './personal.types'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import getLanguagesTimezonesCountries from '@/utils/timezonesCountriesLanguages'
import { handleUserModal } from '@/redux/users/users.reducer'

interface PersonalProps {
  handleUpdate: () => void
  handleCancel: () => void
  loading: boolean
  userData: PersonalUserData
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

  const handleEdit = () => {
    dispatch(handleUserModal(true))
  }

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
          <PersonalBasicInfo
            userData={userData}
            formattedCountry={formattedCountry}
            onEdit={handleEdit}
          />
          <PersonalPreferences
            userData={userData}
            language={language}
            onEdit={handleEdit}
          />
        </div>
      </div>
    </>
  )
}

export default Personal
