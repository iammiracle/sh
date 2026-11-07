import Link from 'next/link'

const Header = () => {
  return (
    <header className="customers__list__header">
      <h1 className="text-left font-semibold text-lg text-primary-blue_dark_1">
        Customers
      </h1>
      <Link passHref href="/customer/create">
        <button className="sales__order__header__button">Add Customer</button>
      </Link>
    </header>
  )
}

export default Header
