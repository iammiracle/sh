import AppIcon from '@/components/Common/AppIcon'
import { ChangeEvent } from 'react'

type SearchInputProps = {
  placeholder?: string
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
}
const SearchInput = ({
  onChange,
  placeholder = 'Search for anything'
}: SearchInputProps) => {
  return (
    <div className="common__search__form">
      <form>
        <label htmlFor="search">
          <AppIcon
            name="search"
            alt="Search"
            height={16}
            width={16}
          />
        </label>
        <input
          type="search"
          name="search"
          id="search"
          placeholder={placeholder}
          onChange={onChange}
        />
      </form>
    </div>
  )
}

export default SearchInput
