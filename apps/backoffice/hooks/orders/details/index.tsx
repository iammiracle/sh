import Message from '@/components/Common/Message'
import { useGetorderbyuuidLazyQuery } from '@/graphql/generated/schema'
import { useAppDispatch } from '@/redux/hooks/hooks'
import { addOrder } from '@/redux/orders/orders.reducer'
import { useRouter } from 'next/router'
import { useEffect } from 'react'

export const useFetchOrderByUUID = () => {
  const dispatch = useAppDispatch()
  const router = useRouter()

  const [getOrderByUUID, getOrderStatus] = useGetorderbyuuidLazyQuery({
    onError: (error) => {
      Message.error(error.message)
    },
    onCompleted: ({ getOrder }) => {
      dispatch(
        addOrder({
          orderStatus: getOrder?.status || 'DRAFT',
          products:
            getOrder?.lines.map((line) => ({
              imageUrl: line.product?.media[0]?.imagekitUrl || '',
              name: line.product?.name as string,
              id: line.product?.id as string,
              price: line.unitPrice,
              quantity: line.quantity,
              total: line.priceSubtotal,
              uuid: line.uuid
            })) || [],
          customer: {
            firstName: getOrder?.customer?.firstName as string,
            lastName: getOrder?.customer?.lastName as string,
            uuid: getOrder?.customer?.uuid,
            phoneNumber: getOrder?.customer?.phoneNumber as string
          },
          id: getOrder?.id,
          totalPrice: getOrder?.totalPrice,
          uuid: getOrder?.uuid,
          orderNumber: getOrder?.number,
          partners: { imageUrl: '' },
          shippingAddress: {
            phoneNumber: getOrder?.shippingAddress?.user?.phoneNumber || '',
            addressUUID: getOrder?.shippingAddress?.uuid,
            city: getOrder?.shippingAddress?.city,
            country: getOrder?.shippingAddress?.country?.name || '',
            email: getOrder?.shippingAddress?.user?.email,
            state: getOrder?.shippingAddress?.state || '',
            street: getOrder?.shippingAddress?.streetAddress,
            zip: getOrder?.shippingAddress?.postalCode
          }
        })
      )
    }
  })
  useEffect(() => {
    if (getOrderStatus.loading) {
      Message.loading('Fetching order', 'getOrderByUUIDLoader')
    } else {
      Message.destroy('getOrderByUUIDLoader')
    }
  }, [getOrderStatus.loading])

  useEffect(() => {
    if (router.query.uuid) {
      getOrderByUUID({
        variables: {
          uuid: router.query.uuid as string
        }
      })
    }
  }, [router.query, getOrderByUUID])
}
