import { GetcategorybyuuidQuery } from '@/graphql/generated/schema'
import { Tabs } from 'antd'
import ProductTable from './ProductsTable'
import SubCategoriesTable from './SubCategoriesTable'

const { TabPane } = Tabs

interface CategoriesTabProps {
  data: GetcategorybyuuidQuery | undefined
}

const CategoriesTab = ({ data }: CategoriesTabProps) => {
  return (
    <div className="category__tab mt-7">
      <Tabs defaultActiveKey="1">
        <TabPane tab="SubCategories" key="1">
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
        </TabPane>
        <TabPane tab="Products" key="2">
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
        </TabPane>
      </Tabs>
    </div>
  )
}

export default CategoriesTab
