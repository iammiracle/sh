import type { GetServerSideProps } from 'next'
import { StoreHead } from '@/components/Layout'
import HomeCategories from '@/components/home/HomeCategories'
import HomeContact from '@/components/home/HomeContact'
import HomeEditorial from '@/components/home/HomeEditorial'
import HomeFavourites from '@/components/home/HomeFavourites'
import { HomeHero, HomeProof } from '@/components/home/HomeHero'
import HomeNewIn from '@/components/home/HomeNewIn'
import { safeUrl } from '@/lib/format'
import { catalogProps, CatalogProps } from '@/lib/server'

export default function Home({ store, products, categories, shipping }: CatalogProps) {
  const currency = store.storeCurrency || 'NGN'
  const heroProduct = products[2] || products[0]
  const heroImage =
    safeUrl(store.homepageBannerImagekitUrl) ||
    safeUrl(heroProduct?.media?.[0]?.imagekitUrl)
  const promoImage =
    safeUrl(products[1]?.media?.[0]?.imagekitUrl) ||
    safeUrl(products[0]?.media?.[0]?.imagekitUrl)
  const featured = products.slice(0, 8)
  const cheapestShipping = shipping
    .filter((option) => option.visibleOnCheckout)
    .sort((a, b) => Number(a.price || 0) - Number(b.price || 0))[0]

  const countFor = (slug: string) =>
    products.filter((product) => product.category?.slug === slug).length

  const imageForCategory = (slug: string) =>
    safeUrl(categories.find((category) => category.slug === slug)?.imagekitUrl) ||
    safeUrl(
      products.find((product) => product.category?.slug === slug)?.media?.[0]?.imagekitUrl
    )

  return (
    <>
      <StoreHead description={`Shop ${store.name} online.`} />

      <HomeHero
        store={store}
        heroProduct={heroProduct}
        heroImage={heroImage}
        categories={categories}
        currency={currency}
      />
      <HomeProof store={store} cheapestShipping={cheapestShipping} currency={currency} />
      <HomeCategories
        categories={categories}
        countFor={countFor}
        imageForCategory={imageForCategory}
      />
      <HomeNewIn featured={featured} />
      <HomeEditorial store={store} promoImage={promoImage} />
      <HomeFavourites featured={featured} currency={currency} />
      <HomeContact store={store} />
    </>
  )
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const data = await catalogProps(context)
  if (!data) return { notFound: true }
  return { props: data }
}
