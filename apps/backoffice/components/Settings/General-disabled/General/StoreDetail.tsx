// import TextInput from '@/components/Common/TextInput'
// import { updateBusinessField } from '@/redux/business/business.reducer'
// import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
// import FormHeader from './FormHeader'

// const StoreDetail = () => {
//   const dispatch = useAppDispatch()
//   const { businessEmail, phoneNumber, businessName } = useAppSelector(
//     (state) => state.business.business
//   )
//   return (
//     <>
//       <FormHeader
//         heading="Store Details"
//         info="Your customers will use this info to contact you"
//       />
//       <div className="settings__store__details mt-7">
//         <div>
//           <TextInput
//             labelTitle="Business Name"
//             name="businessName"
//             value={businessName || ''}
//             onChange={(e: any) => {
//               dispatch(
//                 updateBusinessField({
//                   fieldName: 'businessName',
//                   value: e.target.value as string
//                 })
//               )
//             }}
//           />
//         </div>
//         <div>
//           <TextInput
//             labelTitle="Business email"
//             name="businessEmail"
//             value={businessEmail || ''}
//             onChange={(e: any) => {
//               dispatch(
//                 updateBusinessField({
//                   fieldName: 'businessEmail',
//                   value: e.target.value as string
//                 })
//               )
//             }}
//           />
//           <p className="font-xs mt-3">
//             We’ll use this address if we need to contact you about your account.
//           </p>
//         </div>
//       </div>
//       <div className="settings__store__details mt-7">
//         <div>
//           <TextInput
//             labelTitle="Phone"
//             name="phoneNumber"
//             value={phoneNumber || ''}
//             onChange={(e: any) => {
//               dispatch(
//                 updateBusinessField({
//                   fieldName: 'phoneNumber',
//                   value: e.target.value as string
//                 })
//               )
//             }}
//           />
//         </div>
//         <div>
//           <div>
//             <TextInput
//               labelTitle="Business URL"
//               name="businessUrl"
//               value={location.host}
//               disabled={true}
//               onChange={() => {}}
//             />
//           </div>
//         </div>
//       </div>
//     </>
//   )
// }

// export default StoreDetail

import React from 'react'

const StoreDetail = () => {
  return (
    <div>StoreDetail</div>
  )
}

export default StoreDetail
