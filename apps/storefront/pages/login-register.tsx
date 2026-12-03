import Link from 'next/link'
import { useRouter } from 'next/router'
import type { GetServerSideProps } from 'next'
import { FormEvent, useState } from 'react'
import { StoreHead } from '@/components/Layout'
import {
  useLoginMutation,
  useRegisterMutation,
  useSessionQuery
} from '@/graphql/shbackend/gen/schema'
import client from '@/lib/apollo'
import { CoreProps, coreProps } from '@/lib/server'

const errorText = (
  errors: Array<{ messages?: string | null } | null> | null | undefined
) => errors?.map((error) => error?.messages).find(Boolean) || ''

export default function LoginRegisterPage({ store }: CoreProps) {
  const router = useRouter()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')

  const { data: sessionData, loading: sessionLoading } = useSessionQuery({
    fetchPolicy: 'network-only',
    errorPolicy: 'ignore'
  })

  const next =
    typeof router.query.next === 'string' &&
    router.query.next.startsWith('/') &&
    !router.query.next.startsWith('//')
      ? router.query.next
      : '/account'

  const [login, { loading: loggingIn }] = useLoginMutation()
  const [register, { loading: registering }] = useRegisterMutation()

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')

    try {
      if (mode === 'register') {
        const { data, errors } = await register({
          variables: {
            input: {
              email,
              password,
              firstName,
              lastName,
              phoneNumber: phone
            }
          }
        })
        if (errors?.length) throw new Error(errors[0].message)
        if (!data?.createUser?.ok) {
          throw new Error(errorText(data?.createUser?.errors) || 'Could not create your account.')
        }
      }

      const { data, errors } = await login({ variables: { email, password } })
      if (errors?.length) throw new Error(errors[0].message)
      if (!data?.tokenAuth?.user) throw new Error('That email and password did not work.')

      await client.clearStore()
      await router.push(next)
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Something went wrong.')
    }
  }

  return (
    <>
      <StoreHead title={mode === 'login' ? 'Sign in' : 'Create an account'} />

      <section className="section">
        <div className="shell auth-card">
          <div className="text-center" style={{ marginBottom: '1.5rem' }}>
            <p className="eyebrow">Your account</p>
            <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: '0.4rem' }}>
              {mode === 'login' ? 'Welcome back' : 'Join the shop'}
            </h1>
            <p className="muted">
              {mode === 'login'
                ? 'Sign in to see your orders and check out faster.'
                : `Create an account to keep track of orders at ${store.name}.`}
            </p>
          </div>

          {sessionLoading ? null : sessionData?.myUserInfo ? (
            <div className="panel text-center">
              <p>You are already signed in as {sessionData.myUserInfo.email}.</p>
              <Link className="button" href="/account">
                Go to your account
              </Link>
            </div>
          ) : (
            <div className="panel">
              <div className="tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'login'}
                  onClick={() => {
                    setMode('login')
                    setError('')
                  }}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'register'}
                  onClick={() => {
                    setMode('register')
                    setError('')
                  }}
                >
                  Create account
                </button>
              </div>

              {error ? <div className="alert">{error}</div> : null}

              <form onSubmit={submit} className="stack">
                {mode === 'register' ? (
                  <div className="form-grid">
                    <div className="field">
                      <label htmlFor="firstName">First name</label>
                      <input
                        id="firstName"
                        className="input"
                        value={firstName}
                        autoComplete="given-name"
                        required
                        onChange={(event) => setFirstName(event.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="lastName">Last name</label>
                      <input
                        id="lastName"
                        className="input"
                        value={lastName}
                        autoComplete="family-name"
                        required
                        onChange={(event) => setLastName(event.target.value)}
                      />
                    </div>
                    <div className="field field-full">
                      <label htmlFor="phone">Phone number</label>
                      <input
                        id="phone"
                        className="input"
                        type="tel"
                        value={phone}
                        autoComplete="tel"
                        required
                        onChange={(event) => setPhone(event.target.value)}
                      />
                    </div>
                  </div>
                ) : null}

                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    className="input"
                    type="email"
                    value={email}
                    autoComplete="email"
                    required
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="password">Password</label>
                  <input
                    id="password"
                    className="input"
                    type="password"
                    value={password}
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    required
                    minLength={8}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                </div>
                {mode === 'login' ? (
                  <p className="muted" style={{ textAlign: 'right' }}>
                    <Link href="/forgot-password">Forgot your password?</Link>
                  </p>
                ) : null}

                <button
                  type="submit"
                  className="button"
                  style={{ width: '100%' }}
                  disabled={loggingIn || registering}
                >
                  {loggingIn || registering
                    ? 'Please wait…'
                    : mode === 'login'
                      ? 'Sign in'
                      : 'Create account'}
                </button>
              </form>

              <p className="muted text-center" style={{ margin: '1rem 0 0', fontSize: '0.85rem' }}>
                {mode === 'login' ? (
                  <>
                    New here?{' '}
                    <button
                      type="button"
                      className="button-ghost"
                      onClick={() => setMode('register')}
                    >
                      Create an account
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{' '}
                    <button
                      type="button"
                      className="button-ghost"
                      onClick={() => setMode('login')}
                    >
                      Sign in
                    </button>
                  </>
                )}
              </p>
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
