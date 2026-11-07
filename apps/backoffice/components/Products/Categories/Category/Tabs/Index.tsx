import { GetcategorybyuuidQuery } from '@/graphql/generated/schema'
import { Tabs } from 'antd'
import ProductTable from './ProductsTable'
import SubCategoriesTable from './SubCategoriesTable'

interface CategoriesTabProps {
  data: GetcategorybyuuidQuery | undefined
}

const CategoriesTab = ({ data }: CategoriesTabProps) => {
  return (
    <div className="category__tab mt-7">
      <Tabs
        defaultActiveKey="1"
        items={[
          {
            key: '1',
            label: 'SubCategories',
            children: (
              <SubCategoriesTable
                subcategories={
                  data?.getCategory
                    ? data.getCategory?.children.map((sub) => ({
                        categoryName: sub.name,
                        id: sub.id,
                        noOfProducts: sub.productSet.length,
                        subCategory: sub.children.length
                      }))
                    : []
                }
              />
            )
          },
          {
            key: '2',
            label: 'Products',
            children: (
              <ProductTable
                products={
                  data?.getCategory
                    ? data?.getCategory?.productSet.map((product) => ({
                        id: product.id,
                        name: product.name,
                        noOfProducts: product.stock,
                        categories: 1
                      }))
                    : []
                }
              />
            )
          }
        ]}
      />
    </div>
  )
}

export default CategoriesTab
