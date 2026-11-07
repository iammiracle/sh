import { GetcategorybyuuidQuery } from '@/graphql/generated/schema'
import GeneralInfo from './GeneralInfo'
import Header from './Header'
import Media from './Media'
import Organization from './Organization'
import Seo from './Seo'
import CategoriesTab from './Tabs/Index'

interface CategoryProps {
  handleSave: () => void
  loading: boolean
  buttonName?: string
  categoryData?: GetcategorybyuuidQuery
}

const Category = ({
  handleSave,
  loading,
  categoryData,
  buttonName
}: CategoryProps) => {
  return (
    <div className="category__edit">
      <div className="pt-6">
        <Header onSave={handleSave} loading={loading} buttonName={buttonName} />
      </div>
      <div className="w-full mt-5">
        <div className="category__edit__body">
          <div className="category__edit__body__left">
            <GeneralInfo />
            <CategoriesTab data={categoryData} />
          </div>
          <div className="category__edit__body__right">
            <Media />
            <Organization />
            <Seo />

            {/*   TEMPORARILY REMOVE THIS COMPONENT FROM THE UI */}
            {/*   <NewMeta />   */}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Category
