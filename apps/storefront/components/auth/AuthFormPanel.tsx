import Link from 'next/link'
import type { FormEvent } from 'react'

export type AuthMode = 'login' | 'register'

interface AuthFormPanelProps {
  mode: AuthMode
  email: string
  password: string
  firstName: string
  lastName: string
  phone: string
  error: string
  submitting: boolean
  onTabChange: (mode: AuthMode) => void
  onModeChange: (mode: AuthMode) => void
  onSubmit: (event: FormEvent) => void
  onEmailChange: (value: string) => void
  onPasswordChange: (value: string) => void
  onFirstNameChange: (value: string) => void
  onLastNameChange: (value: string) => void
  onPhoneChange: (value: string) => void
}

export default function AuthFormPanel({
  mode,
  email,
  password,
  firstName,
  lastName,
  phone,
  error,
  submitting,
  onTabChange,
  onModeChange,
  onSubmit,
  onEmailChange,
  onPasswordChange,
  onFirstNameChange,
  onLastNameChange,
  onPhoneChange
}: AuthFormPanelProps) {
  return (
    <div className="panel">
      <div className="tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'login'}
          onClick={() => onTabChange('login')}
        >
          Sign in
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'register'}
          onClick={() => onTabChange('register')}
        >
          Create account
        </button>
      </div>

      {error ? <div className="alert">{error}</div> : null}

      <form onSubmit={onSubmit} className="stack">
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
                onChange={(event) => onFirstNameChange(event.target.value)}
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
                onChange={(event) => onLastNameChange(event.target.value)}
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
                onChange={(event) => onPhoneChange(event.target.value)}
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
            onChange={(event) => onEmailChange(event.target.value)}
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
            onChange={(event) => onPasswordChange(event.target.value)}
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
          disabled={submitting}
        >
          {submitting ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}
        </button>
      </form>

      <p className="muted text-center" style={{ margin: '1rem 0 0', fontSize: '0.85rem' }}>
        {mode === 'login' ? (
          <>
            New here?{' '}
            <button
              type="button"
              className="button-ghost"
              onClick={() => onModeChange('register')}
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
              onClick={() => onModeChange('login')}
            >
              Sign in
            </button>
          </>
        )}
      </p>
    </div>
  )
}
