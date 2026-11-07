import { useRouter } from 'next/router'
import CategoriesTable, { DataType } from './Table/CategoriesTable'

interface CategoriesProps {
  categories: DataType[]
  handleDelete: (uuid:string) => void
}

const Categories = ({ categories, handleDelete }: CategoriesProps) => {
  const router = useRouter()

  return (
    <div className="categories">
      <header className="categories__header">
        <h1 className="text-left font-semibold text-lg text-primary-blue_dark_1">
          Categories
        </h1>
        <button
          className="categories__header__button"
          onClick={() => {
            router.push('/category/create')
          }}
        >
          Add Category
        </button>
      </header>
      <CategoriesTable categories={categories} handleDelete={handleDelete} />
    </div>
  )
}

export default Categories
