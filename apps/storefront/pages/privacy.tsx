import type { GetServerSideProps } from 'next'
import { StoreHead } from '@/components/Layout'
import { CoreProps, coreProps } from '@/lib/server'

export default function PrivacyPage({ store }: CoreProps) {
  return (
    <>
      <StoreHead title="Privacy" />

      <section className="section">
        <div className="shell narrow">
          <p className="eyebrow">Last updated 20 November 2026</p>
          <h1 style={{ marginBottom: '1rem' }}>Privacy</h1>
          <div className="prose">
            <p>
              This page explains what {store.name} does with the information you
              give us when you browse, create an account or place an order.
            </p>

            <h2>What we collect</h2>
            <p>
              Contact details (name, email address and phone number), delivery
              addresses, order contents and the messages you send us. If you create
              an account, we also keep a password hash. We never store your card
              number.
            </p>

            <h2>Payments</h2>
            <p>
              Payments are processed by Flutterwave. Flutterwave receives the
              payment details you enter and returns a transaction reference to us.
              We store that reference and the confirmed amount so we can match the
              payment to your order.
            </p>

            <h2>Cookies</h2>
            <p>
              A signed-in session uses two host-only, HttpOnly cookies: a short-lived
              access cookie and a refresh cookie. JavaScript cannot read them. They
              are sent only to the GraphQL endpoint of this shop. Your cart is kept in
              local storage in your browser; clearing it removes the cart.
            </p>

            <h2>How long we keep it</h2>
            <p>
              Order and payment records are kept for as long as needed to run the
              shop and meet accounting obligations. You can ask us to delete
              marketing or account data that we do not need to keep.
            </p>

            <h2>Contact</h2>
            <p>
              For a privacy request, contact{' '}
              {store.businessEmail ? (
                <a href={`mailto:${store.businessEmail}`}>{store.businessEmail}</a>
              ) : (
                'the shop'
              )}
              . We may ask you to confirm your identity before changing or deleting
              account data.
            </p>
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
