import { useEffect } from 'react'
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
  const { languages } = useAppSelector((state) => state.config)
  const countries = useAppSelector((state) => state.config.countries)
  const dispatch = useAppDispatch()

  // Only the fetch remains an effect; the display values are derived.
  useEffect(() => {
    if (languages.length === 0) {
      getLanguagesTimezonesCountries()
    }
  }, [languages.length])

  const language =
    languages.find((item) => item.value === userData.language)?.label || ''
  const formattedCountry = userData.country
    ? countries.find((item) => item.code === userData.country)?.name ||
      userData.country
    : ''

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
