import PersonalSectionHeader from './PersonalSectionHeader'
import { PersonalUserData } from './personal.types'

interface PersonalBasicInfoProps {
  userData: PersonalUserData
  formattedCountry: string
  onEdit: () => void
}

const PersonalBasicInfo = ({
  userData,
  formattedCountry,
  onEdit
}: PersonalBasicInfoProps) => {
  return (
    <>
      <PersonalSectionHeader
        title="BASIC INFO"
        className="flex items-center justify-between"
        onEdit={onEdit}
      />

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
    </>
  )
}

export default PersonalBasicInfo
