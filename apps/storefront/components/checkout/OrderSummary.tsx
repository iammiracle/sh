import { money } from '@/lib/format'
import type { CartLine, ShippingOption } from '@/lib/types'

interface OrderSummaryProps {
  lines: CartLine[]
  subtotal: number
  currency: string
  selectedShipping?: ShippingOption
  placing: boolean
  busy: boolean
  placeOrder: () => Promise<void>
}

export default function OrderSummary({
  lines,
  subtotal,
  currency,
  selectedShipping,
  placing,
  busy,
  placeOrder
}: OrderSummaryProps) {
  return (
    <aside className="panel">
      <h2 style={{ fontSize: '1.4rem' }}>Your order</h2>
      {lines.map((line) => (
        <div className="summary-row" key={line.id}>
          <span>
            {line.name} × {line.quantity}
          </span>
          <span>{money(line.subtotal, currency)}</span>
        </div>
      ))}
      <div className="summary-row">
        <span>Subtotal</span>
        <span>{money(subtotal, currency)}</span>
      </div>
      <div className="summary-row">
        <span>Delivery</span>
        <span>
          {selectedShipping ? money(selectedShipping.price, currency) : 'To be arranged'}
        </span>
      </div>
      <div className="summary-total">
        <span>Total</span>
        <span>{money(subtotal + Number(selectedShipping?.price || 0), currency)}</span>
      </div>

      <button
        type="button"
        className="button"
        style={{ width: '100%', marginTop: '1.2rem' }}
        onClick={() => void placeOrder()}
        disabled={placing || busy}
      >
        {placing ? 'Opening secure payment…' : 'Pay with Flutterwave'}
      </button>
      <p className="muted" style={{ fontSize: '0.8rem', marginTop: '0.8rem' }}>
        You will pay on Flutterwave. The shop never sees your card details.
      </p>
    </aside>
  )
}
