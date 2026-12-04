import React, { useContext } from 'react'
import AppIcon from '@/components/Common/AppIcon'
import { UserDetailsContext, UserTab } from './UserDetails'
import { Dropdown } from 'antd'

interface SidebarProps {
  firstName: string
  lastName: string
  email: string
}
const Sidebar = ({ lastName, firstName, email }: SidebarProps) => {
  const { tab, setTab, showSidebar, setShowSidebar } =
    useContext(UserDetailsContext)

  return (
    <>
      <div className="user__sidebar__container" data-show={showSidebar} />
      <aside className="user__sidebar" data-show={showSidebar}>
        <div className="user__sidebar__avatar">
          <div className="user__sidebar__photo font-xs">
            {firstName ? firstName[0] + lastName[0] : ''}
          </div>
          <div className="ml-2">
            <h5 className="font-base text-primary-blue_dark_4">
              {firstName + ' ' + lastName}
            </h5>
            <h6 className="font-xs">{email}</h6>
          </div>
          <div className="absolute right-4">
            <Dropdown
              trigger={['click']}
              placement="bottomRight"
              popupRender={() =>
                <>
                  <div className="user__sidebar__dropdown" key="dropdown">
                    <button className="user__sidebar__dropdown__item">
                      <AppIcon
                        name="camera"
                        alt="Change Photo"
                        height={16}
                        width={16}
                        style={{ objectFit: 'contain' }}
                      />
                      <span className="ml-2">Change Photo</span>
                    </button>
                    <button className="user__sidebar__dropdown__item">
                      <AppIcon
                        name="edit"
                        alt="Update Profile"
                        height={16}
                        width={16}
                        style={{ objectFit: 'contain' }}
                      />
                      <span className="ml-2">Update Profile</span>
                    </button>
                  </div>
                </>
              }
            >
              <button>
                <AppIcon
                  name="edit"
                  alt="Edit User"
                  height={14}
                  width={14}
                />
              </button>
            </Dropdown>
          </div>
        </div>

        <ul className="user__sidebar__nav">
          <li>
            <button
              className="font-base flex items-center"
              style={{
                color:
                  tab === UserTab.PERSONAL ? '#0544DD' : 'rgba(11, 25, 45, 0.5)'
              }}
              onClick={() => {
                setShowSidebar(false)
                setTab(UserTab.PERSONAL)
              }}
            >
              {tab === UserTab.PERSONAL && (
                <AppIcon
                  name="user"
                  alt="Edit User"
                  height={16}
                  width={16}
                />
              )}
              {tab !== UserTab.PERSONAL && (
                <AppIcon
                  name="user"
                  alt="Edit User"
                  height={16}
                  width={16}
                />
              )}
              <span className="ml-2">Personal Information</span>
            </button>
            <div className="absolute right-4">
              {tab === UserTab.PERSONAL && (
                <div className="relative top-1 -right-1">
                  <AppIcon
                    name="right"
                    alt="Collapse"
                    height={18}
                    width={18}
                    style={{ objectFit: 'contain' }}
                  />
                </div>
              )}
              {tab !== UserTab.PERSONAL && (
                <AppIcon
                  name="right"
                  alt="Collapse"
                  height={12}
                  width={12}
                  style={{ objectFit: 'contain' }}
                />
              )}
            </div>
          </li>
          {/* <li>
            <button
              className="font-base flex items-center"
              style={{
                color:
                  tab === UserTab.NOTIFICATION
                    ? '#0544DD'
                    : 'rgba(11, 25, 45, 0.5)'
              }}
              onClick={() => {
                setShowSidebar(false)
                setTab(UserTab.NOTIFICATION)
              }}
            >
              {tab === UserTab.NOTIFICATION && (
                <AppIcon
                  name="bell"
                  alt="Notifications"
                  height={16}
                  width={16}
                />
              )}
              {tab !== UserTab.NOTIFICATION && (
                <AppIcon
                  name="bell"
                  alt="Notifications"
                  height={16}
                  width={16}
                />
              )}
              <span className="ml-2">Notifications</span>
            </button>
            <div className="absolute right-4">
              {tab === UserTab.NOTIFICATION && (
                <div className="relative top-1 -right-1">
                  <AppIcon
                    name="right"
                    alt="Collapse"
                    height={18}
                    width={18}
                    style={{ objectFit: 'contain' }}
                  />
                </div>
              )}
              {tab !== UserTab.NOTIFICATION && (
                <AppIcon
                  name="right"
                  alt="Collapse"
                  height={12}
                  width={12}
                  style={{ objectFit: 'contain' }}
                />
              )}
            </div>
          </li> */}
          <li>
            <button
              className="font-base flex items-center"
              style={{
                color:
                  tab === UserTab.SECURITY ? '#0544DD' : 'rgba(11, 25, 45, 0.5)'
              }}
              onClick={() => {
                setShowSidebar(false)
                setTab(UserTab.SECURITY)
              }}
            >
              {tab === UserTab.SECURITY && (
                <AppIcon
                  name="security"
                  alt="Security"
                  height={16}
                  width={16}
                />
              )}
              {tab !== UserTab.SECURITY && (
                <AppIcon
                  name="security"
                  alt="Security"
                  height={16}
                  width={16}
                />
              )}
              <span className="ml-2">Security Settings</span>
            </button>
            <div className="absolute right-4">
              {tab === UserTab.SECURITY && (
                <div className="relative top-1 -right-1">
                  <AppIcon
                    name="right"
                    alt="Collapse"
                    height={18}
                    width={18}
                    style={{ objectFit: 'contain' }}
                  />
                </div>
              )}
              {tab !== UserTab.SECURITY && (
                <AppIcon
                  name="right"
                  alt="Collapse"
                  height={12}
                  width={12}
                  style={{ objectFit: 'contain' }}
                />
              )}
            </div>
          </li>
        </ul>
      </aside>
    </>
  )
}

export default Sidebar
