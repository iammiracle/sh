import React from "react";

const Subscribe = () => {
  return (
    <div className="  w-full mb-3  flex text-black pb-10  justify-center bg-primary-blue_light_1">
      <div className=" w-full p-5  flex flex-col ">
        <span className="w-full my-3 flex justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="w-8 h-8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
            />
          </svg>
        </span>
        <span className="text-lg font-semibold text-center">
          Join 446,005 entrepreneurs who already have a head start.
        </span>
        <span className="my-3 flex justify-center text-center">
          Get free ecommerce tips,news and inspiring ideas right into your inbox
        </span>
        <span className="flex flex-col mid:flex-row lg:flex-col 2xl:flex-row w-full my-5">
          <input
            type={"text"}
            placeholder="Enter your email address"
            className="h-[44px] w-full pl-[20px] pr-[5px] border border-border rounded-md mid:rounded-r-none lg:rounded-r-md 2xl:rounded-r-none placeholder:font-normal text-[14px] text-secondary outline-none active:border-0 active:outline-none"
          />
          <button className="min-h-[44px] min-w-[150px] mt-3 mid:mt-0 lg:mt-3 2xl:mt-0 rounded-md mid:rounded-l-none lg:rounded-l-md 2xl:rounded-l-none transition-all duration-300 hover:saturate-[10] text-center font-bold bg-primary-blue_dark_2 text-white">
            Subscribe now
          </button>
        </span>
        <span className="w-full text-center ">
          No charge. Unsubscribe anytime.
        </span>
      </div>
    </div>
  );
};

export default Subscribe;
