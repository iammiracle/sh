import { createContext, Dispatch, useState } from 'react'
import Notification from './Notification'
import Personal from '../Containers/PersonalContainer'

import SecurityContainer from '../Containers/SecurityContainer'
import Sidebar from './Sidebar'
import AppIcon from '@/components/Common/AppIcon'

export enum UserTab {
  PERSONAL = 'PERSONAL',
  NOTIFICATION = 'NOTIFICATION',
  SECURITY = 'SECURITY'
}

type ContextProps = {
  tab: UserTab
  showSidebar: boolean
  setTab: Dispatch<UserTab>
  setShowSidebar: Dispatch<boolean>
}

export const UserDetailsContext = createContext<ContextProps>({
  tab: UserTab.PERSONAL,
  showSidebar: false,
  setTab: () => {},
  setShowSidebar: () => {}
})

interface UserDetailsProps {
  firstName: string
  lastName: string
  email: string
}

const UserDetails = ({ lastName, firstName, email }: UserDetailsProps) => {
  const [tab, setTab] = useState(UserTab.PERSONAL)
  const [showSidebar, setShowSidebar] = useState(false)

  return (
    <UserDetailsContext.Provider
      value={{
        tab,
        showSidebar,
        setTab,
        setShowSidebar
      }}
    >
      <>
        <div
          className="user__mobile__overlay"
          data-show={showSidebar}
          onClick={() => setShowSidebar(false)}
        />
        <div className="user__details">
          <div className="user__details__inner cm-border">
            <Sidebar email={email} lastName={lastName} firstName={firstName} />
            <div className="flex-1">
              {tab === UserTab.PERSONAL && <Personal />}
              {tab === UserTab.NOTIFICATION && <Notification />}
              {tab === UserTab.SECURITY && <SecurityContainer />}
              <div className="user__details__mobile">
                <button onClick={() => setShowSidebar(true)}>
                  <AppIcon name="menu" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
    </UserDetailsContext.Provider>
  )
}

export default UserDetails
