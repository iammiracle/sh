// import Address from '@/components/Common/Address/Address'
// import TextInput from '@/components/Common/TextInput'
// import {
//   editBusinessAddress,
//   updateBusinessField
// } from '@/redux/business/business.reducer'
// import { IAddress } from '@/redux/constants'
// import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'

// import { useEffect, useState } from 'react'
// import FormHeader from './FormHeader'

// const StoreAddress = () => {
//   const { street, city, country, postalCode, state,  } = useAppSelector(
//     (state) => state.business.business
//   )
//   const dispatch = useAppDispatch()

//   // const { countries } = useAppSelector((state) => state.config)
//   // useEffect(() => {
//   //   if (countries.length === 0) {
//   //     getLanguagesTimezonesCountries()
//   //   }
//   // }, [countries])

//   // /**
//   //  * Format country
//   //  */
//   // const [formattedCountry, setFormattedCountry] = useState<string>('')
//   // useEffect(() => {
//   //   if (countries.length !== 0 && country && country.length > 0) {
//   //     const index = countries.findIndex((value) => value.code === country)
//   //     if (index === -1) {
//   //       setFormattedCountry(country)
//   //       return
//   //     }

//   //     setFormattedCountry(countries[index].name)
//   //   }
//   // }, [country, countries])

//   // /**
//   //  * Set states from the country input
//   //  */

//   // const [states, setStates] = useState<{ label: string; value: string }[]>([])
//   // useEffect(() => {
//   //   if (country && country.length > 0) {
//   //     const list: string[] = getStates(country.toLowerCase()) || []
//   //     list.length > 0 &&
//   //       setStates(list.map((state) => ({ label: state, value: state })))
//   //   }
//   // }, [country])

//   /**
//    * Set address from google
//    */
//   const [address, setAddress] = useState<IAddress>({})

//   useEffect(() => {
//     if (address && Object.keys(address).length > 0) {
//       const editAddress = { street, city, country, postalCode, state }

//       dispatch(
//         editBusinessAddress({
//           ...editAddress,
//           ...address
//         })
//       )
//     }
//   }, [address])

//   return (
//     <>
//       <FormHeader
//         heading="Store Address"
//         info="This address will appear on your invoices. You can edit the address used to calculate shipping rates in your shipping settings."
//       />

//       <div className="settings__store__address mt-7">
//         <Address
//           streetAddress={true}
//           streetValue={street}
//           setParentAddress={setAddress}
//         />
//       </div>
//       {/* <div className="settings__store__address mt-7">
//         <div>
//           <TextInput
//             labelTitle="Street"
//             name="street"
//             value={street || ''}
//             onChange={(e: any) => {
//               dispatch(
//                 updateBusinessField({
//                   fieldName: 'street',
//                   value: e.target.value as string
//                 })
//               )
//             }}
//           />
//         </div>
//         <div>
//           <TextInput
//             labelTitle="Appartment, suite, etc (optional)"
//             name="suite"
//             value={suite || ''}
//             onChange={(e: any) => {
//               dispatch(
//                 updateBusinessField({
//                   fieldName: 'suite',
//                   value: e.target.value as string
//                 })
//               )
//             }}
//           />
//         </div>
//       </div> */}

//       <div className="settings__store__address mt-7">
//         <div>
//           <TextInput
//             labelTitle="City"
//             name="city"
//             value={city || ''}
//             onChange={(e: any) => {
//               dispatch(
//                 updateBusinessField({
//                   fieldName: 'city',
//                   value: e.target.value as string
//                 })
//               )
//             }}
//           />
//         </div>
//         <div>
//           <TextInput
//             labelTitle="Postal / Zip code"
//             name="postalCode"
//             value={postalCode || ''}
//             onChange={(e: any) => {
//               dispatch(
//                 updateBusinessField({
//                   fieldName: 'postalCode',
//                   value: e.target.value as string
//                 })
//               )
//             }}
//           />
//         </div>
//       </div>

//       <div className="settings__store__address mt-7">
//         <div>
//           <TextInput
//             labelTitle="Country"
//             placeholder="Select your country"
//             name="country"
//             onChange={(e: any) => {
//               dispatch(
//                 updateBusinessField({
//                   fieldName: 'country',
//                   value: e.target.value as string
//                 })
//               )
//             }}
//             value={country || ''}
//           />
//         </div>
//         <div>
//           <TextInput
//             labelTitle="State"
//             placeholder="Select your state"
//             name="state"
//             onChange={(e: any) => {
//               dispatch(
//                 updateBusinessField({
//                   fieldName: 'state',
//                   value: e.target.value as string
//                 })
//               )
//             }}
//             value={state || ''}
//           />
//         </div>
//       </div>
//     </>
//   )
// }

// export default StoreAddress



import React from 'react'

const StoreAddress = () => {
  return (
    <div>StoreAddress</div>
  )
}

export default StoreAddress