import Link from 'next/link'
import { useRouter } from 'next/router'
import type { GetServerSideProps } from 'next'
import { useEffect, useRef, useState } from 'react'
import { StoreHead } from '@/components/Layout'
import { useCreatePaymentMutation } from '@/graphql/shbackend/gen/schema'
import { useCart } from '@/lib/cart'
import { money } from '@/lib/format'
import { CoreProps, coreProps } from '@/lib/server'

const one = (value: string | string[] | undefined): string =>
  Array.isArray(value) ? value[0] || '' : value || ''

export default function VerifyPaymentPage({ store }: CoreProps) {
  const router = useRouter()
  const { clear: clearCart } = useCart()
  const [createPayment] = useCreatePaymentMutation()
  const [state, setState] = useState<'checking' | 'paid' | 'failed'>('checking')
  const [detail, setDetail] = useState('')
  const [total, setTotal] = useState('')
  const started = useRef(false)

  const txRef = one(router.query.tx_ref)
  const transactionId = one(router.query.transaction_id)
  const status = one(router.query.status)

  const missingReference = router.isReady && (!txRef || !transactionId)
  const unsuccessful = router.isReady && Boolean(status) && status !== 'successful'
  const invalid = missingReference || unsuccessful
  const displayState = invalid ? 'failed' : state
  const displayDetail = invalid
    ? missingReference
      ? 'The payment reference is missing.'
      : 'Flutterwave did not confirm this payment as successful.'
    : detail

  useEffect(() => {
    if (!router.isReady || started.current || invalid) return
    started.current = true

    void (async () => {
      try {
        const { data, errors } = await createPayment({
          variables: {
            input: {
              order: txRef,
              txRef,
              transactionId
            }
          }
        })
        if (errors?.length) throw new Error(errors[0].message)
        const payment = data?.createPayment
        if (!payment?.ok || !payment.payment) {
          const message = payment?.errors?.map((error) => error?.messages).find(Boolean)
          throw new Error(message || 'We could not confirm this payment.')
        }

        setState('paid')
        setTotal(
          money(
            payment.payment.total,
            payment.payment.currency || store.storeCurrency || 'NGN'
          )
        )
        clearCart()
      } catch (error) {
        setState('failed')
        setDetail(error instanceof Error ? error.message : 'We could not confirm this payment.')
      }
    })()
  }, [
    clearCart,
    createPayment,
    invalid,
    router.isReady,
    store.storeCurrency,
    transactionId,
    txRef
  ])

  return (
    <>
      <StoreHead title="Payment" />

      <section className="section">
        <div className="shell narrow" style={{ margin: '0 auto' }}>
          <div className="panel text-center">
            {displayState === 'checking' ? (
              <>
                <p className="eyebrow">Please wait</p>
                <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>Confirming your payment</h1>
                <p className="muted">
                  We are checking the transaction with Flutterwave. Keep this page open.
                </p>
              </>
            ) : displayState === 'paid' ? (
              <>
                <p className="eyebrow">Payment received</p>
                <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>Thank you</h1>
                <p className="muted">
                  {total ? `We received ${total}. ` : ''}
                  Your order is confirmed and the shop will be in touch about delivery.
                </p>
                <div className="row" style={{ justifyContent: 'center', marginTop: '1.5rem' }}>
                  <Link className="button" href="/order">
                    View order
                  </Link>
                  <Link className="button button-secondary" href="/products">
                    Keep shopping
                  </Link>
                </div>
              </>
            ) : (
              <>
                <p className="eyebrow">Payment not confirmed</p>
                <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>Something went wrong</h1>
                <p className="alert" style={{ textAlign: 'left' }}>
                  {displayDetail}
                </p>
                <p className="muted">
                  If money left your account, contact the shop with reference{' '}
                  <strong>{txRef || 'unknown'}</strong>. Do not pay again until they check it.
                </p>
                <div className="row" style={{ justifyContent: 'center', marginTop: '1.5rem' }}>
                  <Link className="button" href="/cart">
                    Return to cart
                  </Link>
                  <Link className="button button-secondary" href="/contact">
                    Contact the shop
                  </Link>
                </div>
              </>
            )}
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
