import type { Key, ReactNode } from 'react'
import type { MenuProps } from 'antd'

export type MenuItem = Required<MenuProps>['items'][number]

export function getItem(
  label: ReactNode,
  key: Key,
  icon?: ReactNode,
  children?: MenuItem[],
  type?: 'group'
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
    type
  } as MenuItem
}

export const DashboardNavigation = [
  {
    icon: '/store/static-assets/icons/dashboard-',
    title: 'Dashboard',
    route: '/dashboard'
  }
]

export const MenuNavigation = [
  {
    icon: '/store/static-assets/icons/avatar-',
    title: 'Customers',
    route: '/customers'
  },
  {
    icon: '/store/static-assets/icons/orders-',
    title: 'Orders',
    route: '/orders'
  }
]

// Temp: redirect /user route to /user/details
// export const BusinessNavigation = [
//   {
//     icon: '/store/static-assets/icons/user-',
//     title: 'Users',
//     route: '/user',
//     subRoute: '/user'
//   }
// ]

export const SettingsNavigation = [
  {
    icon: '/store/static-assets/icons/settings-',
    title: 'Settings',
    route: '/settings'
  }
]

export const AndDesignPathFormat = (path: string) => {
  if (path.includes('products')) {
    if (path === '/products') {
      return ['/products', 'products']
    }
  }

  if (path.includes('categories')) {
    if (path === '/categories') {
      return ['/categories', 'products']
    }
  }

  if (path === '/collections') {
    return ['/collections', 'products']
  }

  if (path === '/category/edit') {
    return ['categories', 'products']
  }
  if (path === '/category/create') {
    return ['/categories', 'products']
  }
  if (path === '/collection/edit') {
    return ['/collections', 'products']
  }
  if (path === '/collection/create') {
    return ['/collections', 'products']
  }

  return [path]
}
