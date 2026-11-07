import { useGetallcategoriesQuery } from '@/graphql/generated/schema'
import React from 'react'
import Organization from './Organization'

const OrganizationContainer = () => {
  const { data } = useGetallcategoriesQuery()

  return <Organization data={data?.allCategories || []} />
}

export default OrganizationContainer
