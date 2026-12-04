import { createContext, Dispatch, useState } from 'react'
import Sidebar, { SETTINGSTAB } from './Sidebar'
import CurrencyContainer from '../Containers/CurrencyContainer'
import SocialsContainer from '../Containers/SocialsContainer'
import BusinessSettingsContainer from '../Containers/BusinessSettingsContainer'
import StoreAddressContainer from '../Containers/StoreAddressContainer'
import BankDetailsContainer from '../Containers/BankDetailsContainer'
import StandardsContainer from '../Containers/StandardsContainer'
import SiteSettingsContainer from '../Containers/SiteSettingsContainer'
import AppIcon from '@/components/Common/AppIcon'

type ContextProps = {
  tab: SETTINGSTAB
  showSidebar: boolean
  setTab: Dispatch<SETTINGSTAB>
  setShowSidebar: Dispatch<boolean>
}

export const GeneralSettingsContext = createContext<ContextProps>({
  tab: SETTINGSTAB.BUSINESSSETTINGS,
  showSidebar: false,
  setTab: () => {},
  setShowSidebar: () => {}
})

const GeneralSettings = () => {
  const [tab, setTab] = useState(SETTINGSTAB.BUSINESSSETTINGS)
  const [showSidebar, setShowSidebar] = useState(false)

  return (
    <GeneralSettingsContext.Provider
      value={{
        tab,
        showSidebar,
        setTab,
        setShowSidebar
      }}
    >
      <>
        <div
          className="general_settings2__mobile__overlay"
          data-show={showSidebar}
          onClick={() => setShowSidebar(false)}
        />
        <div className="general_settings2">
          <div className="user__details__inner cm-border">
            <Sidebar />
            <div className="flex-1">
              {tab === SETTINGSTAB.SITESETTINGS && <SiteSettingsContainer />}
              {tab === SETTINGSTAB.BUSINESSSETTINGS && (
                <BusinessSettingsContainer />
              )}
              {tab === SETTINGSTAB.STOREADDRESSES && <StoreAddressContainer />}
              {tab === SETTINGSTAB.BANKDETAILS && <BankDetailsContainer />}
              {tab === SETTINGSTAB.CURRENCY && <CurrencyContainer />}
              {tab === SETTINGSTAB.STANDARDS && <StandardsContainer />}
              {tab === SETTINGSTAB.SOCIALS && <SocialsContainer />}
              <div className="user__details__mobile">
                <button onClick={() => setShowSidebar(true)}>
                  <AppIcon name="menu" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
    </GeneralSettingsContext.Provider>
  )
}

export default GeneralSettings
