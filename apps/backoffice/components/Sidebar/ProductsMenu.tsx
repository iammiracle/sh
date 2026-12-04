import { useRouter } from 'next/router'
import type { MenuProps } from 'antd'
import { Menu } from 'antd'
import AppIcon from '@/components/Common/AppIcon'
import { AndDesignPathFormat, getItem } from './navigation'

const ProductsMenu = () => {
  const router = useRouter()

  const onClickProduct: MenuProps['onClick'] = (e) => {
    if (e && e.key) {
      router.push(e.key)
    }
  }

  const productsIcon = <AppIcon name="products" alt="Products" width={18} height={18} />

  return (
    <div className="sidebar__navigation__menu">
      <Menu
        onClick={onClickProduct}
        defaultSelectedKeys={AndDesignPathFormat(router.pathname)}
        defaultOpenKeys={AndDesignPathFormat(router.pathname)}
        mode="inline"
        inlineCollapsed={false}
        items={[
          getItem('Products', 'products', productsIcon, [
            getItem('All Products', '/products'),
            getItem('Categories', '/categories'),
            getItem('Collections', '/collections')
          ])
        ]}
        expandIcon={(item) => {
          return (
            <>
              {!item.isOpen && (
                <AppIcon name="left" alt="Collapse" width={10} height={10} />
              )}
              {item.isOpen && (
                <AppIcon name="down" alt="Expand" width={10} height={10} />
              )}
            </>
          )
        }}
      />
    </div>
  )
}

export default ProductsMenu
