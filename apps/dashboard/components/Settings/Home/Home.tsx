import Image from 'next/image'
import Router from 'next/router'

type SettingsNavigationProps = {
  icon: string
  title: string
  text: string
  route: string
}

const SettingsNavigation: SettingsNavigationProps[] = [
  {
    icon: '/store/static-assets/icons/settings-md.png',
    title: 'General Settings',
    text: 'View you update your store details',
    route: '/settings/general'
  },
  {
    icon: '/store/static-assets/icons/payment.png',
    title: 'Payment Providers',
    text: 'Enable and manage your store’s payment providers',
    route: ''
  },
  {
    icon: '/store/static-assets/icons/cart.png',
    title: 'Checkout',
    text: 'Customize your online checkout process',
    route: ''
  },
  {
    icon: '/store/static-assets/icons/bell-md.png',
    title: 'Notifications',
    text: 'Manage notifications sent to you and your customers',
    route: ''
  },
  {
    icon: '/store/static-assets/icons/sales.png',
    title: 'Sales Channels',
    text: 'Manage the channels you use to sell your products and services',
    route: ''
  },
  {
    icon: '/store/static-assets/icons/sales.png',
    title: 'Languages',
    text: 'Manage the languages your customers can view on your store',
    route: ''
  },
  {
    icon: '/store/static-assets/icons/shipping.png',
    title: 'Shipping',
    text: 'Manage how you ship orders to customers',
    route: '/settings/shipping'
  },
  {
    icon: '/store/static-assets/icons/bill.png',
    title: 'Billing',
    text: 'Manage the languages your customers can view on your store',
    route: ''
  }
]

const SettingsHome = () => {
  return (
    <div className="pt-6 px-7 settings__home">
      <header>
        <h1 className="text-left font-semibold text-lg text-primary-blue_dark_1">
          Settings
        </h1>
        <div className="settings__home__body">
          <div className="settings__home__wrapper">
            {SettingsNavigation.map(({ icon, title, text, route }) => (
              <div
                key={title}
                className="settings__home__item"
                onClick={() => Router.push(route)}
              >
                <span
                  className={`z-10 opacity-0 ${
                    route ? 'hover:opacity-0' : 'hover:opacity-90'
                  }  absolute top-0 border p-1 w-full h-full bg-gray-200/90   rounded-md flex flex-col items-center justify-center `}
                >
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="w-6 h-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                      />
                    </svg>
                  </span>

                  <span>coming soon</span>
                </span>
                <div className="settings__home__icon z-0">
                  <Image
                    src={icon}
                    alt={title}
                    height={24}
                    width={24}
                    style={{ objectFit: 'contain' }}
                  />
                </div>
                <div>
                  <h4
                    className="font-base   text-primary-blue_dark_1 mb-1"
                    style={{
                      fontSize: '16px'
                    }}
                  >
                    {title}
                  </h4>
                  <h6 className="font-xs base:w-10/12">{text}</h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>
    </div>
  )
}

export default SettingsHome
