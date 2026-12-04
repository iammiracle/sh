import type { CSSProperties } from 'react'
import Link from 'next/link'
import AppIcon from '@/components/Common/AppIcon'
import type { NavLink } from './navigation'

interface SidebarNavListProps {
  items: NavLink[]
  pathname: string
  iconSize: number
  iconStyle?: CSSProperties
  className?: string
}

const SidebarNavList = ({
  items,
  pathname,
  iconSize,
  iconStyle,
  className
}: SidebarNavListProps) => {
  return (
    <ul className={className}>
      {items.map(({ route, title, icon }) => {
        const isActive = pathname.includes(route)

        return (
          <li
            className={`sidebar__navigation__list ${
              isActive ? 'sidebar__navigation__list__active' : ''
            }
                  `}
            key={title}
          >
            <Link href={route} className="sidebar__navigation__link">
              <AppIcon
                name={icon}
                alt={title}
                width={iconSize}
                height={iconSize}
                style={iconStyle}
              />
              <span className="inline-block ml-4">{title}</span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

export default SidebarNavList
