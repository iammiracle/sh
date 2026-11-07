import Goback from '@/components/Common/Goback'
import { FC } from 'react'
import Router from 'next/router'

type Props = {
  onSave(): void
  loading: boolean
}

const Header: FC<Props> = ({ onSave, loading }) => {
  return (
    <>
      <Goback />
      <header className="customer__edit__header">
        <div>
          <h1 className="text-left font-medium text-md base:text-lg text-primary-blue_dark_1">
            <span>
              {Router.pathname === '/customer/create' ? 'Create' : 'Edit'}{' '}
              Customer
            </span>
          </h1>
        </div>
        <div className="w-6" />
        <div className="customer__edit__header__btn">
          <button
            className="customer__edit__header__save"
            onClick={onSave}
            disabled={loading}
          >
            Save
          </button>
        </div>
      </header>
    </>
  )
}

export default Header
