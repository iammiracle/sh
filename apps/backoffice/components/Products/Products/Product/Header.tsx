import { FC } from 'react'
import Goback from '@/components/Common/Goback'
import Router from 'next/router'

type Props = {
  onSave(): void
  loading: boolean
  buttonName?: string
}

const Header: FC<Props> = ({ loading, onSave, buttonName = 'Save' }) => {
  return (
    <div>
      <Goback />
      <header className="product__edit__header mt-2">
        <div>
          <h1 className="text-left font-medium text-md base:text-lg text-primary-blue_dark_1">
            <span>
              {Router.pathname === '/product/edit' ? 'Edit' : 'New'} Product
            </span>
          </h1>
        </div>

        <div className="product__edit__header__btn">
          <button className=" " onClick={onSave} disabled={loading}>
            {buttonName}
          </button>
        </div>
      </header>
    </div>
  )
}

export default Header
