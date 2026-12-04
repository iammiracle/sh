import { ArrowRightIcon } from "@heroicons/react/24/outline";
import type { NextPage } from "next";
import React from "react";
import { Container } from "./container";
import AppIcon from "./appIcon";
import type { IconName } from "./appIcon";

import { motion } from "framer-motion";

const marketingPattern: { title: string; icon: IconName; description: string }[] = [
  {
    title: "Social media commerce",
    icon: "socialNetwork",
    description:
      "Our social media tools helps you promote your business and sell your products on your social media accounts.",
  },
  {
    title: "Trusted Hustle",
    icon: "verified",
    description:
      "With SellHustle commerce tool, you will be building a trusted hustle. Potential customers gets to verify your hustle.",
  },
  {
    title: "Search Engine Optimazation",
    icon: "seo",
    description:
      "SellHustle takes care of SEO for you. With the proper setup, your products and business gets better ranking on search engines.",
    // "Search engine optimazation (SEO) is the art and science of getting pages to rank higher in search engines.",
  },
];
const Demo: NextPage = () => {
  const [showDashboard, setShowDashboard] = React.useState(false);
  return (
    <Container bg="bg-gray-50">
      <div className="space-y-5 items-center md:grid md:grid-cols-10 md:gap-x-8 md:gap-y-20 md:space-y-0 py-6 md:py-10">
        <div className="col-span-6 relative flex flex-col my-2">
          <h2 className="!leading-tight text-2xl text-gray-900 lg:max-w-xl sm:text-3xl md:text-4xl font-bold lg:font-extrabold lg:text-5xl md:mb-4">
            <span className="md:block">
              Build a successful online business with our Commerce tools.
            </span>
          </h2>
        </div>
        <div className="col-span-4 rounded-md relative">
          <p className="text-gray-500 text-base md:text-lg lg:text-xl mb-7 text-justify">
            <span className="block my-3">
              With Sellhustle you can create a free ecommerce website and start
              selling anywhere with just a few clicks. It is designed to grow
              your revenue and provide the best commerce experience to your
              customers.
            </span>
          </p>
        </div>
      </div>
      <div className="relative flex flex-col md:grid grid-cols-3 gap-8">
        {marketingPattern.map((item, index) => (
          <motion.div
            initial={{
              x: -20,
            }}
            whileInView={{ x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
            key={item.title}
            viewport={{ amount: 0.7, once: true }}
            className="relative flex hover:-translate-y-1 ease-in duration-300 card-drop-shadow flex-col md:col-span-1 rounded-md p-6 lg:p-9"
          >
            <div className="mb-4 md:mb-5 rounded-full bg-white flex justify-center items-center w-12 h-12">
              <AppIcon name={item.icon} className="h-6 w-6 text-blue-700" />
            </div>{" "}
            <h2 className="text-lg font-bold text-gray-900 lg:max-w-xl sm:text-xl lg:text-2xl mb-4 capitalize">
              <span className="md:block xl:inline">{item.title}</span>
            </h2>
            <p className="text-gray-500 text-base md:text-base mb-7">
              {item.description}
            </p>
            <div className="flex group text-sm items-center md:text-base cursor-pointer font-bold hover:opacity-75">
              <span className="h-full">Discover more </span>
              <span className="ml-2 group-hover:translate-x-2 transition-all ease-in duration-300 flex justify-center items-center">
                <ArrowRightIcon
                  className="h-4 w-6 mt-1 font-bold"
                  aria-hidden="true"
                />
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <div id="features" className="relative w-full bg-transparent cursor-pointer group py-4 my-24 max-w-7xl mx-auto px-5 md:px-0">
        <div className="floating absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 ">
          <button
            onClick={() => setShowDashboard(!showDashboard)}
            className="flex items-center justify-center rounded-full hover:scale-[1.05] transition-all ease-in duration-75 bg-blue-600 px-8 py-2 text-base font-medium text-white hover:bg-blue-700 w-[150px] h-[150px] md:text-lg"
          >
            {showDashboard ? "Close" : "Show"} dashboard
          </button>
        </div>
        <div
          className={`relative preserve-3d ${
            showDashboard ? "my-rotate-y-180" : ""
          } w-full h-auto duration-1000`}
        >
          <div className="invisible image-wrapper">
            <img
              className="rounded-2xl drop-shadow-lg w-full"
              src="/demo-dashboard.jpg"
              alt=""
            ></img>
          </div>
          <div className="top-0 absolute backface-hidden w-full h-full">
            <div className="image-wrapper">
              <img
                className="rounded-2xl drop-shadow-lg w-full"
                src="/demo-dashboard.jpg"
                alt="SellHustle merchant dashboard preview"
              />
            </div>
          </div>
          <div className="top-0 absolute my-rotate-y-180 backface-hidden w-full h-auto overflow-hidden">
            <div className="image-wrapper">
              <img
                className="rounded-2xl drop-shadow-lg w-full"
                src="/demo-img.png"
                alt="SellHustle storefront preview"
              />
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Demo;
