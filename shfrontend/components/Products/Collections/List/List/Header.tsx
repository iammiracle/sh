import Link from 'next/link'

const Header = () => {
  return (
    <header className="collections__list__header mt-2">
      <div>
        <h1 className="text-left font-medium text-md base:text-lg text-primary-blue_dark_1">
          <span>Collections</span>
        </h1>
      </div>
      <div className="w-6" />
      <div className="collections__list__header__btn">
        <Link passHref href={'/collection/create'}>
          <button className="">Add Collection</button>
        </Link>
      </div>
    </header>
  )
}

export default Header
