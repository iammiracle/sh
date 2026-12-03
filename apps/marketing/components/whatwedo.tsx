import type { NextPage } from "next";
import { Container } from "./container";

import { motion } from "framer-motion";

const WhatWeDo: NextPage = () => {
  return (
    <div className="bg-blue-700">
      <Container className="md:pb-32 pb-16">
        <div className="w-full md:w-[90%] mx-auto gap-y-16 space-y-12 md:gap-x-8 md:gap-y-32 md:space-y-0 flex flex-col">
          <OneSection
            titleOne="Boost your sales"
            titleTwo="with our live commerce"
            desc={[
              "You can develop deeper connections with customers through live streaming and build long-term relationship with your customers. This will give your brand more trust and customers get to see what they are ordering for, not just a picture.",
            ]}
            image="/images/wwd2.jpeg"
            spanText="01 - Live Sales"
            buttons={[
              {
                text: "Scale your brand now",
                type: "primary",
              },
            ]}
          />

          <OneSection
            titleOne="Increase your sales"
            titleTwo="on social media"
            desc={[
              "Social media audience research isn't complicated. It is mainly about narrowing your focus while expanding your reach. We've created a free social media audiesnce research template to help you keep track of all the information you learn as you conduct your research.",
            ]}
            image="/images/wwd1.jpeg"
            spanText="02 - Social Media"
            reverse
            buttons={[
              {
                text: "Contact us",
                type: "primary",
              },
              {
                text: "Success story",
                type: "secondary",
              },
            ]}
          />
        </div>
      </Container>
    </div>
  );
};

export default WhatWeDo;

function OneSection({
  titleOne,
  titleTwo,
  titleThree,
  desc,
  image,
  spanText,
  reverse = false,
  buttons,
}: {
  titleOne: string;
  titleTwo: string;
  desc: string[];
  image: string;
  spanText: string;
  reverse?: boolean;
  titleThree?: string;
  buttons: {
    text: string;
    type: "primary" | "secondary";
  }[];
}) {
  return (
    <motion.div
      initial={{ y: 10 }}
      whileInView={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeIn" }}
      viewport={{ amount: 0.5, once: true }}
      className={`flex flex-col w-full md:flex-row md:gap-20 gap-8`}
    >
      <div className="relative w-full flex flex-col py-3 justify-center">
        <span
          className={`py-2 rounded-lg mb-1 text-[#6C57DB] bg-[#E5E8FF] w-max px-6 text-xs font-semibold ${
            reverse ? "md:rounded-bl-none" : "rounded-br-none"
          }`}
        >
          {spanText.toUpperCase()}
        </span>
        <h2 className="text-2xl font-semibold text-gray-900 lg:max-w-xl sm:text-3xl md:text-4xl lg:text-5xl md:font-bold mb-4 !leading-tight">
          <span className="md:block">{titleOne}</span>{" "}
          <span className="md:block">{titleTwo}</span>{" "}
          {titleThree && <span className="md:block">{titleThree}</span>}
        </h2>
        <p className="text-gray-500 w-full md:w-4/5 text-base md:text-md mb-7">
          {desc.map((txt) => (
            <span key={txt} className="block my-2">
              {txt}
            </span>
          ))}
        </p>
        <div className="flex gap-8 justify-start">
          {buttons.map((btn) => (
            <button
              key={btn.text}
              className={`w-max px-4 py-3 font-medium text-base rounded-lg ${
                btn.type === "primary"
                  ? "text-white bg-[#6C57DB]"
                  : "text-black border-black border-[1px]"
              }`}
            >
              {btn.text}
            </button>
          ))}
        </div>
      </div>
      <motion.div
        initial={{ scale: 0.97 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.5, ease: "easeIn" }}
        viewport={{ amount: 1, once: true }}
        className={`rounded-md ${
          reverse ? "md:order-first order-first" : "md:order-none order-first"
        } w-full h-full relative`}
      >
        <img
          className="rounded-2xl drop-shadow-lg w-auto object-cover object-center md:w-full h-full ml-auto"
          src={image}
          alt=""
        />
      </motion.div>
    </motion.div>
  );
}
