// import SelectInput from '@/components/Common/SelectInput'
// import { updateBusinessField } from '@/redux/business/business.reducer'
// import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
// import getLanguagesTimezonesCountries from '@/utils/timezonesCountriesLanguages'
// import { useEffect } from 'react'
// import FormHeader from './FormHeader'

// const Formats = () => {
//   const dispatch = useAppDispatch()
//   const { timezone } = useAppSelector((state) => state.business.business)
//   const { timezones } = useAppSelector((state) => state.config)
//   useEffect(() => {
//     if (timezones.length === 0) {
//       getLanguagesTimezonesCountries()
//     }
//   }, [timezones])
//   return (
//     <>
//       <FormHeader
//         heading="Standards and formats"
//         info="Standards and formats are used to calculate product prices, shipping weights, and order times."
//       />
//       <div className="settings__store__formats mt-7">
//         <div>
//           <SelectInput
//             labelTitle="Timezone"
//             value={timezone || ''}
//             placeholder="Select your timezone"
//             options={timezones}
//             loading={timezones.length === 0}
//             name="timezones"
//             onChange={(e: any) => {
//               dispatch(
//                 updateBusinessField({
//                   fieldName: 'timezone',
//                   value: e.value as string
//                 })
//               )
//             }}
//           />
//         </div>
//         {/* <div>
//           <TextInput
//             labelTitle="Unit System"
//             name="unitSystem"
//             placeholder="Enter unit system"
//             value={unitSystem || ''}
//             onChange={(e: any) => {
//               dispatch(
//                 updateBusinessField({
//                   fieldName: 'unitSystem',
//                   value: e.target.value as string
//                 })
//               )
//             }}
//           />
//         </div>
//         <div>
//           <TextInput
//             labelTitle="Default weight unit"
//             name="weightUnit"
//             placeholder="Enter weight unit"
//             value={defaultWeightUnit || ''}
//             onChange={(e: any) => {
//               dispatch(
//                 updateBusinessField({
//                   fieldName: 'defaultWeightUnit',
//                   value: e.target.value as string
//                 })
//               )
//             }}
//           />
//         </div> */}
//       </div>
//     </>
//   )
// }

// export default Formats


import React from 'react'

const Formats = () => {
  return (
    <div>Formats</div>
  )
}

export default Formats