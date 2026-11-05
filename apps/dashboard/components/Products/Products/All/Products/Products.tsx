import { useRouter } from 'next/router'
import ProductsTableContainer from '../Containers/ProductsTable'

const Products = () => {
  const router = useRouter()
  return (
    <div className="products">
      <header className="products__header">
        <h1 className="text-left font-semibold text-lg text-primary-blue_dark_1">
          Products
        </h1>
        <button
          className="products__header__button"
          onClick={() => {
            router.push('/product/create')
          }}
        >
          Add Product
        </button>
      </header>
      <ProductsTableContainer />
    </div>
  )
}

export default Products
