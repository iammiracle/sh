import PersonalSectionHeader from './PersonalSectionHeader'
import { PersonalUserData } from './personal.types'

interface PersonalPreferencesProps {
  userData: PersonalUserData
  language: string
  onEdit: () => void
}

const PersonalPreferences = ({
  userData,
  language,
  onEdit
}: PersonalPreferencesProps) => {
  return (
    <>
      <PersonalSectionHeader
        title="PREFERENCES"
        className="flex items-center justify-between mt-10"
        onEdit={onEdit}
      />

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
    </>
  )
}

export default PersonalPreferences
