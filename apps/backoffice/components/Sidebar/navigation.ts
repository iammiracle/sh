import type { Key, ReactNode } from 'react'
import type { MenuProps } from 'antd'
import type { IconName } from '@/components/Common/AppIcon'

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

export interface NavLink {
  icon: IconName
  title: string
  route: string
}

export const DashboardNavigation: NavLink[] = [
  {
    icon: 'dashboard',
    title: 'Dashboard',
    route: '/dashboard'
  }
]

export const MenuNavigation: NavLink[] = [
  {
    icon: 'customers',
    title: 'Customers',
    route: '/customers'
  },
  {
    icon: 'orders',
    title: 'Orders',
    route: '/orders'
  }
]

export const SettingsNavigation: NavLink[] = [
  {
    icon: 'settings',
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
