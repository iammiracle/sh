import type { CheckoutAddress } from '@/lib/types'

const COUNTRIES = [
  ['NG', 'Nigeria'],
  ['GH', 'Ghana'],
  ['KE', 'Kenya'],
  ['ZA', 'South Africa'],
  ['GB', 'United Kingdom'],
  ['US', 'United States']
]

interface AddressPanelProps {
  form: CheckoutAddress
  update: (key: keyof CheckoutAddress, value: string) => void
}

export default function AddressPanel({ form, update }: AddressPanelProps) {
  return (
    <div className="panel">
      <h2 style={{ fontSize: '1.4rem' }}>Delivery address</h2>
      <div className="form-grid">
        <div className="field field-full">
          <label htmlFor="street">Street address</label>
          <input
            id="street"
            className="input"
            value={form.street}
            autoComplete="street-address"
            onChange={(event) => update('street', event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="city">City</label>
          <input
            id="city"
            className="input"
            value={form.city}
            autoComplete="address-level2"
            onChange={(event) => update('city', event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="state">State / region</label>
          <input
            id="state"
            className="input"
            value={form.state}
            autoComplete="address-level1"
            onChange={(event) => update('state', event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="postalCode">Postal code</label>
          <input
            id="postalCode"
            className="input"
            value={form.postalCode}
            autoComplete="postal-code"
            onChange={(event) => update('postalCode', event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="country">Country</label>
          <select
            id="country"
            className="select"
            value={form.country}
            autoComplete="country"
            onChange={(event) => update('country', event.target.value)}
          >
            {COUNTRIES.map(([code, name]) => (
              <option key={code} value={code}>
                {name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}
