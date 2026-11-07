import GeneralInfo from './GeneralInfo'
import Header from './Header'
import Organization from './Organization'
import Seo from './Seo'
import VariantOptions from '../Variants/Variants'
import Router from 'next/router'

interface ProductProps {
  handleSave: () => void
  loading: boolean
  buttonName?: string
}

const Product = ({ handleSave, loading, buttonName }: ProductProps) => {
  return (
    <div className="product__edit">
      <div className="pt-6">
        <Header onSave={handleSave} loading={loading} buttonName={buttonName} />
      </div>
      <div className="w-full mt-5">
        <div className="product__edit__body">
          <div className="product__edit__body__left">
            <GeneralInfo />
            {/* <Inventory /> */}

            {Router.pathname === '/product/edit' && <VariantOptions />}
          </div>
          <div className="product__edit__body__right">
            <Organization />
            <Seo />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Product
