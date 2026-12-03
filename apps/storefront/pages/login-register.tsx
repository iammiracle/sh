import Link from 'next/link'
import { useRouter } from 'next/router'
import type { GetServerSideProps } from 'next'
import { FormEvent, useState } from 'react'
import AuthFormPanel from '@/components/auth/AuthFormPanel'
import type { AuthMode } from '@/components/auth/AuthFormPanel'
import { StoreHead } from '@/components/Layout'
import {
  useLoginMutation,
  useRegisterMutation,
  useSessionQuery
} from '@/graphql/shbackend/gen/schema'
import client from '@/lib/apollo'
import { errorText, safeNextPath } from '@/lib/auth'
import { CoreProps, coreProps } from '@/lib/server'

export default function LoginRegisterPage({ store }: CoreProps) {
  const router = useRouter()
  const [mode, setMode] = useState<AuthMode>('login')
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

  const next = safeNextPath(router.query.next)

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
            <AuthFormPanel
              mode={mode}
              email={email}
              password={password}
              firstName={firstName}
              lastName={lastName}
              phone={phone}
              error={error}
              submitting={loggingIn || registering}
              onTabChange={(nextMode) => {
                setMode(nextMode)
                setError('')
              }}
              onModeChange={setMode}
              onSubmit={submit}
              onEmailChange={setEmail}
              onPasswordChange={setPassword}
              onFirstNameChange={setFirstName}
              onLastNameChange={setLastName}
              onPhoneChange={setPhone}
            />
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
