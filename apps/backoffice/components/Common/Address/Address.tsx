import PlacesAutocomplete, { geocodeByAddress } from 'react-places-autocomplete'
import Message from '../Message'

import { useState } from 'react'

import { Spin } from 'antd'
import { IAddress } from '@/redux/constants'

interface AddressProps {
  setParentAddress: (address: IAddress) => void
  type?: 'shipping' | 'billing'
  heightInPixels?: string
  streetValue?: string
  streetAddress?: boolean
}

const Address = ({
  setParentAddress,
  type,
  heightInPixels,
  streetValue,
  streetAddress
}: AddressProps) => {
  const [streetDraft, setStreetDraft] = useState<string | null>(null)

  // The street prop seeds the input; typing keeps a local draft so the field
  // stays editable without copying the prop into state inside an effect.
  const address = streetDraft ?? (streetAddress && streetValue ? streetValue : '')

  const handleSelect = async (address: string) => {
    try {
      const results = await geocodeByAddress(address)
      const add = getAddressFromComponents(results[0].address_components)
      setParentAddress({
        street: add.street,
        city: add.city,
        state: add.state,
        country: add.country,
        zip: add.postalCode,
        type: type
      })
    } catch {
      Message.error('An error occurred. Try again!')
    }
  }

  const handleError = (_: string, clearSuggestions: () => void) => {
    clearSuggestions()
    Message.error('Address not found!')
  }

  const handleChange = (address: string) => {
    setStreetDraft(address)
  }

  return (
    <PlacesAutocomplete
      value={address}
      onSelect={handleSelect}
      onError={handleError}
      shouldFetchSuggestions={true}
      onChange={handleChange}
      searchOptions={{ types: ['address'] }}
    >
      {({ getInputProps, suggestions, getSuggestionItemProps, loading }) => (
        <div className="flex flex-col ">
          <label className="text-primary-blue_dark_1 mb-4 block text-[14px]">
            {streetAddress ? 'Street' : 'Address Line'}
          </label>
          <span
            className={
              'flex items-center cm-border group w-full  rounded-[4px] h-[47px] text-[14px] px-4 text-[rgba(0, 0, 0, 0.747)] '
            }
            style={{ height: heightInPixels }}
          >
            <input
              {...getInputProps({
                placeholder: 'Enter your address',
                className:
                  'location-search-input  h-full w-full active:outline-none active:border-0 border-0 outline-none shadow-0 '
              })}
            />
            {loading && (
              <div className="w-fit h-full flex  items-center">
                <Spin style={{ height: '16px', width: '16px' }} />
              </div>
            )}
          </span>
          <div
            className={
              'autocomplete-dropdown-container mt-2 ' +
              `${suggestions.length > 0 && 'cm-border rounded-md '}`
            }
          >
            {suggestions.map((suggestion, index) => {
              return (
                <span key={index}>
                  <div
                    {...getSuggestionItemProps(suggestion, {
                      className: `${
                        suggestion.active
                          ? 'suggestion-item--active hover:cursor-pointer'
                          : 'suggestion-item'
                      } p-2 hover:bg-primary-blue_light_2 mt-2`
                    })}
                  >
                    <span className="text-primary-blue_dark_1">
                      {suggestion.description}
                    </span>
                  </div>
                </span>
              )
            })}
          </div>
        </div>
      )}
    </PlacesAutocomplete>
  )
}

export default Address

interface AddressComponent {
  long_name: string
  types: string[]
}

const getAddressFromComponents = (geo: AddressComponent[]) => {
  const streetNumber = geo.find((g) =>
    g.types.find((t) => t === 'street_number')
  )?.long_name
  const streetName = geo.find((g) =>
    g.types.find((t) => t === 'route')
  )?.long_name
  const cityName = geo.find(
    (g) =>
      g.types.find((t) => t === 'locality') &&
      g.types.find((t) => t === 'political')
  )?.long_name
  const stateName = geo.find(
    (g) =>
      g.types.find((t) => t === 'administrative_area_level_1') &&
      g.types.find((t) => t === 'political')
  )?.long_name
  const countryName = geo.find(
    (g) =>
      g.types.find((t) => t === 'country') &&
      g.types.find((t) => t === 'political')
  )?.long_name
  const zip = geo.find((g) =>
    g.types.find((t) => t === 'postal_code')
  )?.long_name

  /**
   * Unify streetNumber and streetName
   */
  const unifyStreet = (): string | undefined => {
    if (streetName || streetNumber) {
      if (streetName && streetNumber) {
        return streetNumber + ' ' + streetName
      }
      if (streetName) return streetName
      return streetNumber
    }
    return undefined
  }

  return {
    street: unifyStreet(),
    city: cityName,
    state: stateName,
    country: countryName,
    postalCode: zip
  }
}
