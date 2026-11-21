import Link from 'next/link'
import type { GetServerSideProps } from 'next'
import { StoreHead } from '@/components/Layout'
import { CoreProps, coreProps } from '@/lib/server'

export default function AboutPage({ store }: CoreProps) {
  return (
    <>
      <StoreHead
        title="About"
        description={`The story behind ${store.name}.`}
      />

      <section className="section">
        <div className="shell narrow">
          <p className="eyebrow">Our story</p>
          <h1 style={{ marginBottom: '1.2rem' }}>
            A small shop with a long memory.
          </h1>
          <div className="prose">
            <p className="lead">
              {store.name} is an independent shop
              {store.city ? ` based in ${store.city}` : ''}. We started with a simple
              idea: stock fewer things, choose them carefully, and treat every order
              like it is going to a neighbour.
            </p>
            <p>
              The shop is built on SellHustle, a multi-tenant commerce platform made
              for African merchants. That means the catalog, checkout and order
              updates you see here are backed by the same API that powers other
              independent stores. Each shop keeps its own products, customers and
              orders in its own database schema.
            </p>
            <h2>What we care about</h2>
            <p>
              Clear prices, honest stock counts, and a checkout that works on the
              connections people actually have. If something is not right, tell us
              and we will fix it.
            </p>
            <h2>Where to find us</h2>
            <p>
              {store.street ? `${store.street}, ` : ''}
              {store.city ? `${store.city}, ` : ''}
              {store.state ? `${store.state}, ` : ''}
              {store.country?.name || ''}
            </p>
            <p>
              {store.phoneNumber ? <>{store.phoneNumber}<br /></> : null}
              {store.businessEmail ? (
                <a href={`mailto:${store.businessEmail}`}>{store.businessEmail}</a>
              ) : null}
            </p>
            <p>
              <Link className="button" href="/products">
                Browse the shop
              </Link>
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
