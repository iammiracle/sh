import Image from 'next/image'
import { useRouter } from 'next/router'
import type { MenuProps } from 'antd'
import { Menu } from 'antd'
import { AndDesignPathFormat, getItem } from './navigation'

const isProductsSection = (pathname: string) =>
  pathname.includes('/products') ||
  pathname.includes('/product') ||
  pathname.includes('/collection') ||
  pathname.includes('/collections') ||
  pathname.includes('/categories') ||
  pathname.includes('/category')

const ProductsMenu = () => {
  const router = useRouter()

  const onClickProduct: MenuProps['onClick'] = (e) => {
    if (e && e.key) {
      router.push(e.key)
    }
  }

  const productsIcon = (
    <Image
      src={`/store/static-assets/icons/product-${
        isProductsSection(router.pathname) ? 'dark' : 'light'
      }.png`}
      alt="Products"
      height={18}
      width={18}
      style={{ objectFit: 'contain' }}
    />
  )

  return (
    <div className="sidebar__navigation__menu">
      <Menu
        onClick={onClickProduct}
        defaultSelectedKeys={AndDesignPathFormat(router.pathname)}
        defaultOpenKeys={AndDesignPathFormat(router.pathname)}
        mode="inline"
        inlineCollapsed={false}
        items={[
          getItem(
            'Products',
            'products',
            productsIcon,
            [
              getItem('All Products', '/products'),
              getItem('Categories', '/categories'),
              getItem('Collections', '/collections')
            ]
          )
        ]}
        expandIcon={(item) => {
          return (
            <>
              {!item.isOpen && (
                <Image
                  src="/store/static-assets/icons/back.png"
                  alt="Collapse"
                  height={10}
                  width={10}
                  style={{ objectFit: 'contain' }}
                />
              )}
              {item.isOpen && (
                <Image
                  src="/store/static-assets/icons/down.png"
                  alt="Expand"
                  height={10}
                  width={10}
                  style={{ objectFit: 'contain' }}
                />
              )}
            </>
          )
        }}
      />
    </div>
  )
}

export default ProductsMenu
