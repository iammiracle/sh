import Link from 'next/link'
import type { StoreInfo } from '@/lib/types'

export default function HomeContact({ store }: { store: StoreInfo }) {
  return (
    <section className="v6-section">
      <div className="shell">
        <div className="v6-contact">
          <div>
            <p className="v6-label">Questions?</p>
            <h2>We are a message away.</h2>
            <p>
              Order questions, delivery notes, or help choosing a gift — the shop
              replies personally.
            </p>
          </div>
          <div className="v6-contact-actions">
            {store.businessEmail ? (
              <a className="v6-button" href={`mailto:${store.businessEmail}`}>
                Email the shop
              </a>
            ) : null}
            <Link className="v6-button v6-button-dark" href="/contact">
              Contact page
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
