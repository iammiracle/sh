import Goback from '@/components/Common/Goback'
import { FC } from 'react'
import Router from 'next/router'

type Props = {
  onSave(): void
  loading: boolean
  buttonName?: string
}

const Header: FC<Props> = ({ onSave, loading, buttonName = 'Save' }) => {
  return (
    <>
      <Goback />
      <header className="collections__edit__header">
        <div>
          <h1 className="text-left font-medium text-md base:text-lg text-primary-blue_dark_1 mt-2">
            <span>
              {Router.pathname === '/collection/edit' ? 'Edit' : 'New'}{' '}
              Collection
            </span>
          </h1>
        </div>
        <div className="w-6" />
        <div className="collections__edit__header__btn">
          <button onClick={onSave} disabled={loading}>
            {buttonName}
          </button>
        </div>
      </header>
    </>
  )
}

export default Header
