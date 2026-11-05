import { FC } from 'react'
import Goback from '@/components/Common/Goback'
import Router from 'next/router'
type Props = {
  onSave: () => void
  loading: boolean
  buttonName?: string
}

const Header: FC<Props> = ({ onSave, loading, buttonName = 'Save' }) => {
  return (
    <>
      <Goback />
      <header className="category__edit__header">
        <div>
          <h1 className="text-left font-medium text-md base:text-lg text-primary-blue_dark_1 mt-2">
            <span>
              {Router.pathname === '/category/edit' ? 'Edit' : 'New'} Category
            </span>
          </h1>
        </div>
        <div className="w-6" />
        <div className="category__edit__header__btn">
          <button
            className="categories__header__button "
            onClick={onSave}
            disabled={loading}
          >
            {buttonName}
          </button>
        </div>
      </header>
    </>
  )
}

export default Header
