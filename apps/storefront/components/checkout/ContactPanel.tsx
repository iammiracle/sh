import type { CheckoutAddress } from '@/lib/types'

interface ContactPanelProps {
  details: CheckoutAddress
  update: (key: keyof CheckoutAddress, value: string) => void
}

export default function ContactPanel({ details, update }: ContactPanelProps) {
  return (
    <div className="panel">
      <h2 style={{ fontSize: '1.4rem' }}>Contact</h2>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="firstName">First name</label>
          <input
            id="firstName"
            className="input"
            value={details.firstName}
            autoComplete="given-name"
            onChange={(event) => update('firstName', event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="lastName">Last name</label>
          <input
            id="lastName"
            className="input"
            value={details.lastName}
            autoComplete="family-name"
            onChange={(event) => update('lastName', event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            className="input"
            type="email"
            value={details.email}
            autoComplete="email"
            onChange={(event) => update('email', event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            className="input"
            type="tel"
            value={details.phone}
            autoComplete="tel"
            onChange={(event) => update('phone', event.target.value)}
          />
        </div>
      </div>
    </div>
  )
}
