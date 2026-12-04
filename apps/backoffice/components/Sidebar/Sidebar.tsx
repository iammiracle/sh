import { useContext } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import Image from 'next/image'
import { MainLayoutContext } from '../Layout/Main'
import { useAppSelector } from '@/redux/hooks/hooks'
import {
  DashboardNavigation,
  MenuNavigation,
  SettingsNavigation
} from './navigation'
import SidebarNavList from './SidebarNavList'
import ProductsMenu from './ProductsMenu'
import { imagekitTransform } from '@/utils/imagekit'
import AppIcon from '@/components/Common/AppIcon'

const Sidebar = () => {
  const { business, sitesettings } = useAppSelector((state) => state.business)
  const router = useRouter()
  const { showSidebar, setShowSidebar } = useContext(MainLayoutContext)

  return (
    <>
      <div
        className="sidebar__overlay"
        data-show={showSidebar}
        onClick={() => setShowSidebar(false)}
      />
      <div className="sidebar sidebar__fixed" data-show={showSidebar}>
        <div className="sidebar__head relative">
          <div className="sidebar__brand">
            <Link href="/" className="sidebar__logo">
              <Image
                src={
                  (sitesettings.logo &&
                    sitesettings.logo.url.length !== 0 &&
                    imagekitTransform(sitesettings.logo.url, 'tr:w-40,h-40')) ||
                  '/store/static-assets/logo.png'
                }
                alt="Sell Hustle Logo"
                height={40}
                width={40}
                style={{ objectFit: 'contain' }}
                className="rounded-md"
              />
              <span className="ml-2">{business.businessName}</span>
            </Link>
          </div>

          <div className="sidebar__toggle__close lg:hidden">
            <button
              className="sidebar__toggle__close__button"
              onClick={() => setShowSidebar(false)}
            >
              <AppIcon name="left" />
            </button>
          </div>
        </div>

        <div className="sidebar__element">
          {/* Menu Navigation */}
          <h6 className="sidebar__navigation__title mt-4">Menu</h6>

          <SidebarNavList
            items={DashboardNavigation}
            pathname={router.pathname}
            iconSize={18}
            className="sidebar__navigation__ul"
          />

          {/* Ant Design Menu */}
          <ProductsMenu />

          <SidebarNavList
            items={MenuNavigation}
            pathname={router.pathname}
            iconSize={18}
            className="sidebar__navigation__ul"
          />

          {/* Divider */}
          <hr className="my-4 md:min-w-full block" />

          {/* Settings Navigation */}
          <SidebarNavList
            items={SettingsNavigation}
            pathname={router.pathname}
            iconSize={20}
            iconStyle={{ objectFit: 'contain' }}
            className="sidebar__navigation__ul sidebar__navigation__ul__footer"
          />
          <div className="h-4 md:h-8" />
        </div>
      </div>
    </>
  )
}

export default Sidebar
