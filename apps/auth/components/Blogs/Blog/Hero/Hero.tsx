import React from "react";

const Hero = () => {
  return (
    <div className="w-full h-[200px] bg-primary-blue_dark_4 relative">
      <img
        className="w-full h-full object-cover opacity-80"
        src="https://images.unsplash.com/photo-1565728769075-dcbcb8f7f5ac?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8c2hvcHxlbnwwfDB8MHxibGFja3w%3D&auto=format&fit=crop&w=2000&q=60"
        alt=""
      />
      <span className="absolute top-[80px] left-3 lg:left-[100px] md:left-[35px] xs:left-6 lg:text-xl mid:text-lg text-md text-white font-semibold">
        Sellhustle blog
      </span>
    </div>
  );
};

export default Hero;
