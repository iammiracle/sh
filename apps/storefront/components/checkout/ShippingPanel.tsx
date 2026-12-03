import { money } from '@/lib/format'
import type { ShippingOption } from '@/lib/types'

interface ShippingPanelProps {
  options: ShippingOption[]
  selectedShipping?: ShippingOption
  currency: string
  onSelect: (uuid: string, price: number) => void
}

export default function ShippingPanel({
  options,
  selectedShipping,
  currency,
  onSelect
}: ShippingPanelProps) {
  return (
    <div className="panel">
      <h2 style={{ fontSize: '1.4rem' }}>Delivery method</h2>
      {options.length ? (
        options.map((option) => (
          <label className="radio-card" key={option.uuid}>
            <span>
              <strong>{option.name}</strong>
              <small>{option.description || 'Delivery to your address'}</small>
            </span>
            <span className="row">
              <span>{money(option.price, currency)}</span>
              <input
                type="radio"
                name="shipping"
                checked={selectedShipping?.uuid === option.uuid}
                onChange={() => onSelect(option.uuid, Number(option.price || 0))}
              />
            </span>
          </label>
        ))
      ) : (
        <p className="muted" style={{ margin: 0 }}>
          The shop will arrange delivery after your order.
        </p>
      )}
    </div>
  )
}
