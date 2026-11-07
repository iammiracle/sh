// import ImageUpload from '@/components/Common/ImageUpload'
// import ImageView from '@/components/Common/ImageView'
// import {
//   addBusinessFavicon,
//   addBusinessLogo,
//   removeBusinessFavicon,
//   removeBusinessLogo
// } from '@/redux/business/business.reducer'
// import { useAppSelector } from '@/redux/hooks/hooks'
// import React from 'react'
// import FormHeader from './FormHeader'

// const StoreMedia = () => {
//   const { logo, favicon } = useAppSelector((state) => state.business.business)
//   return (
//     <div className="setting__store__media">
//       <FormHeader
//         heading="Store media"
//         info={
//           ''
//           // <p>
//           //   Customers use this currency to buy your products. It can only be
//           //   changed before you’ve made your first sale.
//           // </p>
//         }
//       />
//       <div className="mt-7 flex ">
//         <div className="mr-7">
//           <label htmlFor="Logo">Business logo</label>
//           {(logo && logo.url.length !== 0) || (
//             <ImageUpload
//               addImage={addBusinessLogo}
//               images={logo && logo.url.length !== 0 ? [logo] : []}
//               maxCount={1}
//             />
//           )}
//           {logo && logo.url.length !== 0 && (
//             <ImageView
//               maxWidth={true}
//               removeImage={removeBusinessLogo}
//               name={'logo'}
//               src={logo?.url || ''}
//             />
//           )}
//         </div>
//         <div>
//           <label htmlFor="Favicon">Business Favicon</label>
//           {(favicon && favicon.url.length !== 0) || (
//             <span className="max-w-[150px]">
//               <ImageUpload
//                 addImage={addBusinessFavicon}
//                 images={favicon && favicon.url.length !== 0 ? [favicon] : []}
//                 maxCount={1}
//               />
//             </span>
//           )}
//           {favicon && favicon.url.length !== 0 && (
//             <span className="max-w-[150px]">
//               <ImageView
//                 maxWidth={true}
//                 removeImage={removeBusinessFavicon}
//                 name={'favicon'}
//                 src={favicon.url}

//               />
//             </span>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

// export default StoreMedia

import React from 'react'

const StoreMedia = () => {
  return <div>StoreMedia</div>
}

export default StoreMedia
