import { useGetproductsbycollectionuuidQuery } from '@/graphql/generated/schema'
import {
  createCollectionProduct,
  deleteCollectionProduct,
  setCollectionProducts
} from '@/redux/collections/collections.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import React, { useState } from 'react'
import FeaturedProducts, { ProductProps } from '../FeaturedProducts'

const FeaturedContainer = () => {
  const dispatch = useAppDispatch()
  const { collectionProducts } = useAppSelector(
    (state) => state.collections.collectionProducts
  )
  /**
   * Set options and values
   */
  const [options, setOptions] = useState<{ name: string; id: string }[]>([])

  /**
   * Fetch products options
   */

  const { uuid } = useAppSelector((state) => state.collections.collection)
  useGetproductsbycollectionuuidQuery({
    onCompleted: ({ getCollection, selectProducts }) => {
      if (getCollection) {
        dispatch(
          setCollectionProducts(
            getCollection.collectionproduct.map((cprod) => ({
              status: 'saved',
              uuid: cprod.product.id,
              collectionProductUuid: cprod.uuid
            }))
          )
        )
      }
      if (selectProducts) {
        setOptions(
          selectProducts.map((opt) => ({ name: opt.name, id: opt.id }))
        )
      }
    },
    variables: {
      uuid: uuid as string
    }
  })

  const handleSelect = (e: ProductProps) => {
    // Check if this product already exists
    console.log(e.uuid)
    const cprod = collectionProducts?.filter((cprod) => cprod.uuid === e.uuid)

    /**
     * This collectionProduct does not exists
     * Create a new one
     */
    console.log('rin')
    if (!cprod[0]) {
      console.log('running')
      dispatch(
        createCollectionProduct({
          status: 'unsaved',
          uuid: e.uuid,
          collectionProductUuid: ''
        })
      )
      return
    }
    /**
     * Delete from db
     */

    if (cprod[0].status === 'saved') {
      dispatch(
        deleteCollectionProduct({
          status: 'saved',
          uuid: e.uuid,
          collectionProductUuid: cprod[0].collectionProductUuid
        })
      )
      return
    }

    dispatch(
      deleteCollectionProduct({
        status: 'unsaved',
        uuid: e.uuid,
        collectionProductUuid: ''
      })
    )
  }
  const handleSelectAll = () => {
    //  e: React.Key[]
    // dispatch(setCollectionProducts(e.map(id=>({local:true, }))))
  }

  const handleSave = () => {}
  const handleCancel = () => {}

  return (
    <FeaturedProducts
      handleCancel={handleCancel}
      handleSave={handleSave}
      products={
        options.map((val) => ({
          title: val.name,
          uuid: val.id,
          key: val.id,
          collectionProductUuid: ''
        })) || []
      }
      selectedProducts={collectionProducts.map((prod) => prod.uuid)}
      handleSelect={handleSelect}
      handleSelectAll={handleSelectAll}
    />
  )
}

export default FeaturedContainer
