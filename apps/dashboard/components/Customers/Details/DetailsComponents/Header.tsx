import Router from 'next/router'
import Goback from '@/components/Common/Goback'

interface HeaderProps {
  handleDelete: () => void
}

const Header = ({ handleDelete }: HeaderProps) => {
  return (
    <header className="customer__details__header">
      <Goback />
      <div className="customer__details__header__container mt-2">
        <h1 className="text-left font-medium text-md base:text-lg text-primary-blue_dark_1">
          <span>Customers Detail</span>
        </h1>
        <div className="w-6" />
        <div className="customer__details__header__btn">
          <button
            className="customer__details__header__delete mr-3"
            onClick={handleDelete}
          >
            Delete
          </button>
          <span className="customer__details__header__edit">
            <button
              className=""
              onClick={() =>
                Router.push(
                  '/customer/edit?uuid=' +
                    encodeURIComponent(Router.query.uuid as string)
                )
              }
            >
              Edit
            </button>
          </span>
        </div>
      </div>
    </header>
  )
}

export default Header
