import type { CSSProperties } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface NavItem {
  icon: string
  title: string
  route: string
}

interface SidebarNavListProps {
  items: NavItem[]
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
              <Image
                src={icon + `${isActive ? 'dark.png' : 'light.png'}`}
                alt={title}
                height={iconSize}
                width={iconSize}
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
