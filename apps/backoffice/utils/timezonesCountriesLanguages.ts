import client from '@/config/apollo-client'
import {
  GettimezoneslanguagescountriesDocument,
  GettimezoneslanguagescountriesQuery
} from '@/graphql/generated/schema'
import { setLanguagesTimezonesCountries } from '@/redux/config/config.reducer'
import store from '@/redux/store'

const getLanguagesTimezonesCountries = async () => {
  const result = await client.query<GettimezoneslanguagescountriesQuery>({
    query: GettimezoneslanguagescountriesDocument
  })

  return store.dispatch(
    setLanguagesTimezonesCountries({
      countries:
        result?.data?.getCountries?.map((country) => ({
          code: country?.code as string,
          name: country?.name as string
        })) || [],
      languages:
        result?.data?.getLanguages?.map((language) => ({
          label: language?.label as string,
          value: language?.value as string
        })) || [],
      timezones:
        result?.data?.getTimezones?.map((timezone) => ({
          value: timezone?.value as string,
          label: timezone?.label as string
        })) || []
    })
  )
}

export default getLanguagesTimezonesCountries
