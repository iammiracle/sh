import { useContext } from 'react'
import Image from 'next/image'
import { GeneralSettingsContext } from './index'
import { useAppSelector } from '@/redux/hooks/hooks'
import { tabs } from './sidebarTabs'

export { SETTINGSTAB } from './sidebarTabs'

const Sidebar = () => {
  const { tab, setTab, showSidebar, setShowSidebar } = useContext(
    GeneralSettingsContext
  )
  const { business, sitesettings } = useAppSelector((state) => state.business)
  const { businessName, businessEmail } = business
  const { logo } = sitesettings

  return (
    <>
      <div
        className="generalSettings2__sidebar__container"
        data-show={showSidebar}
      />
      <aside className="generalSettings2__sidebar " data-show={showSidebar}>
        <div className="user__sidebar__avatar">
          <Image
            height={50}
            width={50}
            src={logo?.url || '/store/static-assets/logo.png'}
            alt="logo"
            className="rounded-full "
            style={{ objectFit: 'cover' }}
          />
          <div className="ml-2">
            <h5 className="font-base text-primary-blue_dark_4">
              {businessName}
            </h5>
            <h6 className="font-xs">{businessEmail}</h6>
          </div>
        </div>

        <ul className="generalSettings2__sidebar__nav">
          {tabs.map((listTab, index) => (
            <li key={index}>
              <button
                className="font-base flex items-center"
                style={{
                  color:
                    tab === listTab.tab ? '#0544DD' : 'rgba(11, 25, 45, 0.5)'
                }}
                onClick={() => {
                  setShowSidebar(false)
                  setTab(listTab.tab)
                }}
              >
                <> {listTab.activeIcon}</>

                <span className="ml-2">{listTab.name}</span>
              </button>
              <div className="absolute right-4">
                {tab === listTab.tab && (
                  <div className="relative top-1 -right-1">
                    <Image
                      src="/store/static-assets/icons/right-dark.png"
                      alt="Collapse"
                      height={18}
                      width={18}
                      style={{ objectFit: 'contain' }}
                    />
                  </div>
                )}
                {tab !== listTab.tab && (
                  <Image
                    src="/store/static-assets/icons/right.png"
                    alt="Collapse"
                    height={12}
                    width={12}
                    style={{ objectFit: 'contain' }}
                  />
                )}
              </div>
            </li>
          ))}
        </ul>
      </aside>
    </>
  )
}

export default Sidebar
