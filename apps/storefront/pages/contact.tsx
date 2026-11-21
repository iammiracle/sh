import Link from 'next/link'
import type { GetServerSideProps } from 'next'
import { StoreHead } from '@/components/Layout'
import { safeUrl } from '@/lib/format'
import { CoreProps, coreProps } from '@/lib/server'

export default function ContactPage({ store }: CoreProps) {
  const hours =
    store.openingHour && store.closingHour
      ? `${store.openingHour} – ${store.closingHour}`
      : null

  return (
    <>
      <StoreHead
        title="Contact"
        description={`Get in touch with ${store.name}.`}
      />

      <section className="section">
        <div className="shell">
          <div className="checkout-layout">
            <div>
              <p className="eyebrow">Say hello</p>
              <h1 style={{ marginBottom: '1rem' }}>Talk to the shop</h1>
              <p className="lead">
                Questions about an order, a product, or delivery? Send a message and
                we will get back to you. Include your order number if you have one.
              </p>

              <div className="panel">
                <h2 style={{ fontSize: '1.3rem' }}>Shop details</h2>
                <div className="summary-row">
                  <span>Address</span>
                  <span style={{ textAlign: 'right' }}>
                    {store.street || '—'}
                    {store.city ? <><br />{store.city}</> : null}
                    {store.state ? <><br />{store.state}</> : null}
                    {store.country?.name ? <><br />{store.country.name}</> : null}
                  </span>
                </div>
                <div className="summary-row">
                  <span>Phone</span>
                  <span>{store.phoneNumber || '—'}</span>
                </div>
                <div className="summary-row">
                  <span>Email</span>
                  <span>{store.businessEmail || '—'}</span>
                </div>
                {hours ? (
                  <div className="summary-row">
                    <span>Opening hours</span>
                    <span>{hours}</span>
                  </div>
                ) : null}
              </div>
            </div>

            <aside className="panel">
              <h2 style={{ fontSize: '1.3rem' }}>Quick links</h2>
              <div className="stack">
                {store.businessEmail ? (
                  <a className="button" href={`mailto:${store.businessEmail}`}>
                    Email the shop
                  </a>
                ) : null}
                {store.phoneNumber ? (
                  <a className="button button-secondary" href={`tel:${store.phoneNumber}`}>
                    Call the shop
                  </a>
                ) : null}
                {safeUrl(store.whatsappUrl) ? (
                  <a
                    className="button button-secondary"
                    href={safeUrl(store.whatsappUrl)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp
                  </a>
                ) : null}
                <Link className="button button-secondary" href="/account">
                  View your orders
                </Link>
              </div>
              <hr className="divider" />
              <p className="muted" style={{ fontSize: '0.85rem', margin: 0 }}>
                For payment problems, include the Flutterwave reference from your
                confirmation page so we can trace it quickly.
              </p>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const data = await coreProps(context)
  if (!data) return { notFound: true }
  return { props: data }
}
