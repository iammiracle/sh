import React from "react";
import NavbarHome from "../components/Home/NavbarHome";
import BannerHome from "../components/Home/BannerHome";
function Home() {
  return (
    <div className="bg-white lg:grid  md:grid grid-cols-12 ">
      <div className=" md:h-screen lg:h-screen col-span-7 px-6 lg:pl-12 md:pl-12  pt-6 pb-8  lg:pr-12 md:pr-12 ">
        <NavbarHome />
      </div>
      <div className=" col-span-5 bg-primary-blue_light_6 pt-6">
        <BannerHome />
      </div>
    </div>
  );
}

export default Home;

// export default function Home() {
//   return (
//     <div className="flex items-center justify-center h-screen w-full bg-slate-200">
//       <h1 className="text-9xl">HOME</h1>
//     </div>
//   );
// }
