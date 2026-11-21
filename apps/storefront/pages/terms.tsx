import type { GetServerSideProps } from 'next'
import { StoreHead } from '@/components/Layout'
import { CoreProps, coreProps } from '@/lib/server'

export default function TermsPage({ store }: CoreProps) {
  return (
    <>
      <StoreHead title="Terms" />

      <section className="section">
        <div className="shell narrow">
          <p className="eyebrow">Last updated 20 November 2026</p>
          <h1 style={{ marginBottom: '1rem' }}>Terms of sale</h1>
          <div className="prose">
            <p>
              These terms cover purchases from {store.name}. By placing an order you
              agree to them.
            </p>

            <h2>Orders and prices</h2>
            <p>
              Prices are shown in {store.storeCurrency || 'NGN'} and include the
              amount the shop charges for the item. Delivery is added at checkout
              when the shop offers a delivery option. An order is confirmed when
              payment is confirmed; until then it is a draft and stock is not
              reserved.
            </p>

            <h2>Stock</h2>
            <p>
              We try to keep stock counts accurate. If an item sells out after you
              order, we will contact you to arrange a refund or a replacement.
            </p>

            <h2>Delivery</h2>
            <p>
              Delivery times depend on the destination and the option you choose.
              The shop will contact you if a delivery is delayed or needs a different
              arrangement.
            </p>

            <h2>Returns</h2>
            <p>
              Contact the shop within 14 days of delivery if something is damaged,
              wrong or not as described. We may ask for photos and will agree on a
              replacement or refund before you send anything back.
            </p>

            <h2>Payments</h2>
            <p>
              Payments are processed by Flutterwave. Your card details are handled by
              Flutterwave, not by this shop. The amount charged is the order total
              confirmed at checkout.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about these terms or an order:{' '}
              {store.businessEmail ? (
                <a href={`mailto:${store.businessEmail}`}>{store.businessEmail}</a>
              ) : (
                'contact the shop'
              )}
              {store.phoneNumber ? ` or ${store.phoneNumber}` : ''}.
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
