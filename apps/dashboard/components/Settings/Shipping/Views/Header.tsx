interface Props {
  handleOpenModal: () => void
}
const Header = ({ handleOpenModal }: Props) => {
  return (
    <header className="customers__list__header">
      <h1 className="text-left font-semibold text-lg text-primary-blue_dark_1">
        Shipping
      </h1>

      <button
        onClick={handleOpenModal}
        className="sales__order__header__button"
      >
        New Shiping
      </button>
    </header>
  )
}

export default Header
