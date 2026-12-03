/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { initials } from '@/lib/format'
import type { StoreInfo } from '@/lib/types'

interface HomeEditorialProps {
  store: StoreInfo
  promoImage?: string
}

export default function HomeEditorial({ store, promoImage }: HomeEditorialProps) {
  return (
    <section className="v6-section">
      <div className="v6-editorial">
        <div className="v6-editorial-copy">
          <p className="v6-label">The shop</p>
          <h2>Fewer things. Better chosen.</h2>
          <p>
            We stock a small edit of useful, beautiful objects for the home.
            Every order is packed by hand and sent with care.
          </p>
          <Link className="v6-button v6-button-light" href="/contact">
            Talk to the shop
          </Link>
        </div>
        {promoImage ? (
          <div className="v6-editorial-image">
            <img src={promoImage} alt="" />
          </div>
        ) : (
          <div className="v6-editorial-mark">{initials(store.name)}</div>
        )}
      </div>
    </section>
  )
}
