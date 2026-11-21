import Link from 'next/link'
import { useRouter } from 'next/router'
import type { GetServerSideProps } from 'next'
import { StoreHead } from '@/components/Layout'
import {
  useLogoutMutation,
  useSessionQuery
} from '@/graphql/shbackend/gen/schema'
import client from '@/lib/apollo'
import { money, shortDate } from '@/lib/format'
import { CoreProps, coreProps } from '@/lib/server'

export default function AccountPage({ store }: CoreProps) {
  const router = useRouter()
  const { data, loading } = useSessionQuery({
    fetchPolicy: 'network-only',
    errorPolicy: 'ignore'
  })
  const [logout, { loading: loggingOut }] = useLogoutMutation()
  const user = data?.myUserInfo
  const currency = store.storeCurrency || 'NGN'

  const signOut = async () => {
    try {
      await logout()
    } finally {
      await client.clearStore()
      localStorage.removeItem('sh_last_order')
      await router.push('/')
    }
  }

  return (
    <>
      <StoreHead title="Account" />

      <section className="section">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">Your account</p>
              <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', marginBottom: '0.4rem' }}>
                {user ? `Hello, ${user.firstName || 'there'}` : 'Account'}
              </h1>
              <p className="muted" style={{ margin: 0 }}>
                {user ? user.email : 'Sign in to see your orders and details.'}
              </p>
            </div>
            {user ? (
              <button
                type="button"
                className="button button-secondary"
                onClick={() => void signOut()}
                disabled={loggingOut}
              >
                {loggingOut ? 'Signing out…' : 'Sign out'}
              </button>
            ) : (
              <Link className="button" href="/login-register?next=/account">
                Sign in
              </Link>
            )}
          </div>

          {loading ? (
            <div className="panel">Loading your account…</div>
          ) : !user ? (
            <div className="empty-state">
              <h2>You are not signed in</h2>
              <p className="muted">Sign in to keep your orders in one place.</p>
              <Link className="button" href="/login-register?next=/account">
                Sign in or create an account
              </Link>
            </div>
          ) : (
            <div className="checkout-layout">
              <div>
                <div className="panel">
                  <h2 style={{ fontSize: '1.4rem' }}>Orders</h2>
                  {user.orders.length ? (
                    <div className="order-list">
                      {user.orders.map((order) => (
                        <div className="order-row" key={order.uuid}>
                          <div>
                            <strong>#{order.number}</strong>
                            <p className="muted" style={{ margin: 0, fontSize: '0.85rem' }}>
                              {shortDate(order.updatedAt)} · {order.status.toLowerCase()}
                            </p>
                          </div>
                          <div className="row">
                            <span>{money(order.totalPrice, currency)}</span>
                            <span className="status-pill">{order.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="muted" style={{ margin: 0 }}>
                      No orders yet. <Link href="/products">Start shopping</Link>.
                    </p>
                  )}
                </div>

                <div className="panel">
                  <h2 style={{ fontSize: '1.4rem' }}>Saved addresses</h2>
                  {user.customer?.addressSet?.length ? (
                    <div className="stack">
                      {user.customer.addressSet.map((address) => (
                        <address
                          key={address.uuid}
                          style={{ fontStyle: 'normal', color: 'var(--muted)' }}
                        >
                          {address.streetAddress}
                          <br />
                          {address.city}
                          {address.state ? `, ${address.state}` : ''}
                          {address.postalCode ? ` ${address.postalCode}` : ''}
                          <br />
                          {address.country?.name}
                        </address>
                      ))}
                    </div>
                  ) : (
                    <p className="muted" style={{ margin: 0 }}>
                      Addresses are saved when you check out.
                    </p>
                  )}
                </div>
              </div>

              <aside className="panel">
                <h2 style={{ fontSize: '1.4rem' }}>Details</h2>
                <div className="summary-row">
                  <span>Name</span>
                  <span>
                    {[user.firstName, user.lastName].filter(Boolean).join(' ') || '—'}
                  </span>
                </div>
                <div className="summary-row">
                  <span>Email</span>
                  <span>{user.email}</span>
                </div>
                <div className="summary-row">
                  <span>Phone</span>
                  <span>{user.phoneNumber || '—'}</span>
                </div>
                <hr className="divider" />
                <Link className="button button-secondary" href="/products" style={{ width: '100%' }}>
                  Continue shopping
                </Link>
              </aside>
            </div>
          )}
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
