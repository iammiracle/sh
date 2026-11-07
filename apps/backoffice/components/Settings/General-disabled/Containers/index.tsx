// import Message from '@/components/Common/Message'
// import { useUpdatestoreMutation } from '@/graphql/generated/schema'
// import { clearBusinessEditState } from '@/redux/business/business.reducer'
// import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
// import { getImageFileFromURL } from '@/utils/getImage'
// import handleImageName from '@/utils/getImageName'
// import { useEffect } from 'react'
// import General from '../General'

// const GeneralContainer = () => {
//   const values = useAppSelector((state) => state.business.editBusiness)
//   const dispatch = useAppDispatch()
//   const userUUID = useAppSelector((state) => state.business.business?.uuid)

//   /**
//    * Update Business
//    */
//   const [updateBusiness, updateBusinessStatus] = useUpdatestoreMutation({
//     refetchQueries: ['GETSTORE'],
//     context: { clientName: 'public' },
//     onError: (error) => {
//       Message.error(error.message)
//     },
//     onCompleted: (data) => {
//       if (data.updateStore?.errors) {
//         Message.error(data.updateStore.errors[0]?.messages as string)
//       }
//       if (data.updateStore?.ok) {
//         Message.success('Business updated successfully!')
//       }
//       if (values.favicon && values.favicon.url.length !== 0) {
//         URL.revokeObjectURL(values.favicon.url)
//       }
//       if (values.logo && values.logo.url.length !== 0) {
//         URL.revokeObjectURL(values.logo.url)
//       }
//       dispatch(clearBusinessEditState())
//       /**
//        * Remove business session from sessionStorage so as the new update is loaded automatically.
//        */
//       sessionStorage.removeItem('store:business')
//     }
//   })
//   useEffect(() => {
//     if (updateBusinessStatus.loading) {
//       Message.loading('Updating business', 'updateBusinessLoader')
//     } else {
//       Message.destroy('updateBusinessLoader')
//     }
//   }, [updateBusinessStatus.loading])

//   /**
//    * Validate a street format
//    */
//   const businessName = useAppSelector(
//     (state) => state.business.business.businessName
//   )

//   const handleSave = async () => {
//     updateBusiness({
//       variables: {
//         tenantId: userUUID as string,
//         input: {
//           country: values.country,
//           city: values.city,
//           phoneNumber: values.phoneNumber,
//           postalZipCode: values.postalCode,
//           street: values.street,
//           storeCurrency: values.currency,
//           timezone: values.timezone,
//           businessName: values.businessName,

//           favicon:
//             values.favicon &&
//             values.favicon?.url.length !== 0 &&
//             (await getImageFileFromURL(
//               values.favicon.url,
//               handleImageName(
//                 values.businessName
//                   ? values.businessName + '-favicon'
//                   : businessName + '-favicon',
//                 values.favicon?.name
//               )
//             )),
//           logo:
//             values.logo &&
//             values.logo.url.length !== 0 &&
//             (await getImageFileFromURL(
//               values.logo.url,
//               handleImageName(
//                 values.businessName
//                   ? values.businessName + '-logo'
//                   : businessName + '-logo',
//                 values.logo?.name
//               )
//             )),
//           state: values.state,

//           unitSystem: values.unitSystem,
//           defaultWeightUnit: values.defaultWeightUnit
//         }
//       }
//     })
//   }

//   /**
//    * GET MY TENANTS
//    *
//    */

//   // const getMyTenantsStatus = useGetmytenantsQuery({
//   //   onError: (error) => {
//   //     Message.error(error.message)
//   //   },
//   //   onCompleted: ({ getMyTenants }) => {
//   //     if (getMyTenants) {
//   //       const data = getMyTenants[0]

//   //       dispatch(
//   //         businessDefaultValues({
//   //           businessName: data?.businessName || '',
//   //           city: data?.city || '',
//   //           country: data?.country?.name || '',
//   //           currency: data?.storeCurrency || '',
//   //           id: data?.id,
//   //           phoneNumber: data?.phoneNumber || '',
//   //           postalCode: data?.postalZipCode || '',
//   //           timezone: data?.timezone || '',
//   //           street: data?.street || '',
//   //           uuid: data?.uuid || '',
//   //           businessEmail: data?.businessEmail || '',
//   //           logo: {
//   //             url: data?.imagekitLogoUrl || '',
//   //             name: data?.imagekitLogoUrl || ''
//   //           },
//   //           favicon: {
//   //             url: data?.imagekitFaviconUrl || '',
//   //             name: data?.imagekitFaviconUrl || ''
//   //           },
//   //           state: data?.state || ''
//   //         })
//   //       )
//   //     }
//   //   },
//   //   context: { clientName: 'public' }
//   // })
//   // useEffect(() => {
//   //   if (getMyTenantsStatus.loading) {
//   //     Message.loading('Fetching business details!', 'getBusinessLoader')
//   //   } else {
//   //     Message.destroy('getBusinessLoader')
//   //   }
//   // }, [getMyTenantsStatus.loading])

//   return (
//     <General
//       handleSave={handleSave}
//       loading={Object.keys(values).length === 0}
//     />
//   )
// }

// export default GeneralContainer

import React from 'react'

const Index = () => {
  return <div>Index</div>
}

export default Index
