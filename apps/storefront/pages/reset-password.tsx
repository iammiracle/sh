import Link from 'next/link'
import type { GetServerSideProps } from 'next'
import { FormEvent, useState } from 'react'
import { gql, useMutation } from '@apollo/client'
import { StoreHead } from '@/components/Layout'
import { CoreProps, coreProps } from '@/lib/server'

const RESET_PASSWORD = gql`
  mutation ResetPassword($uid: String!, $token: String!, $password: String!) {
    resetPassword(uid: $uid, token: $token, password: $password) {
      ok
    }
  }
`

export default function ResetPasswordPage({ store }: CoreProps) {
  const [formError, setFormError] = useState('')
  const [resetPassword, { data, error, loading }] = useMutation(RESET_PASSWORD)

  // The fragment is read at submit time and scrubbed before the request, so
  // the token is not held in state and never reaches the server logs.
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormError('')

    const params = new URLSearchParams(window.location.hash.replace(/^#/, ''))
    const uid = params.get('uid') || ''
    const token = params.get('token') || ''
    if (!uid || !token) {
      setFormError('This reset link is invalid or incomplete.')
      return
    }

    const form = new FormData(event.currentTarget)
    const password = String(form.get('password') || '')
    window.history.replaceState({}, '', '/reset-password')
    await resetPassword({ variables: { uid, token, password } })
  }

  const done = Boolean(data?.resetPassword?.ok)
  const message = formError || error?.message || ''

  return (
    <>
      <StoreHead
        title="Reset password"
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
              Reset your password
            </h1>
            <p className="muted">Choose a new password for {store.name}.</p>
          </div>

          {done ? (
            <div className="panel text-center">
              <p>Your password has been reset.</p>
              <Link className="button" href="/login-register">
                Sign in
              </Link>
            </div>
          ) : (
            <div className="panel">
              {message ? <div className="alert">{message}</div> : null}
              <form onSubmit={submit} className="stack">
                <div className="field">
                  <label htmlFor="password">New password</label>
                  <input
                    id="password"
                    name="password"
                    className="input"
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={8}
                  />
                </div>
                <button
                  type="submit"
                  className="button"
                  style={{ width: '100%' }}
                  disabled={loading}
                >
                  {loading ? 'Resetting…' : 'Reset password'}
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
