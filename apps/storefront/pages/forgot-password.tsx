import Link from 'next/link'
import type { GetServerSideProps } from 'next'
import { FormEvent } from 'react'
import { gql, useMutation } from '@apollo/client'
import { StoreHead } from '@/components/Layout'
import { CoreProps, coreProps } from '@/lib/server'

const REQUEST_RESET = gql`
  mutation RequestResetPassword($email: String!) {
    requestResetPassword(email: $email) {
      ok
    }
  }
`

export default function ForgotPasswordPage({ store }: CoreProps) {
  const [requestReset, { data, error, loading }] = useMutation(REQUEST_RESET)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    await requestReset({ variables: { email: String(form.get('email') || '') } })
  }

  const sent = Boolean(data?.requestResetPassword?.ok)

  return (
    <>
      <StoreHead
        title="Forgot password"
        description={`Reset your ${store.name} password.`}
      />

      <section className="section">
        <div className="shell auth-card">
          <div className="text-center" style={{ marginBottom: '1.5rem' }}>
            <p className="eyebrow">Your account</p>
            <h1
              style={{
                fontSize: 'clamp(2rem, 5vw, 3rem)',
                marginBottom: '0.4rem'
              }}
            >
              Forgot your password?
            </h1>
            <p className="muted">
              Enter your email and we will send a reset link if it belongs to an
              account at {store.name}.
            </p>
          </div>

          {sent ? (
            <div className="panel text-center">
              <p>
                If that email is registered, a reset link is on its way. Check
                your inbox and spam folder.
              </p>
              <Link className="button" href="/login-register">
                Back to sign in
              </Link>
            </div>
          ) : (
            <div className="panel">
              {error ? <div className="alert">{error.message}</div> : null}
              <form onSubmit={submit} className="stack">
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    className="input"
                    type="email"
                    autoComplete="email"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="button"
                  style={{ width: '100%' }}
                  disabled={loading}
                >
                  {loading ? 'Sending…' : 'Send reset link'}
                </button>
              </form>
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
