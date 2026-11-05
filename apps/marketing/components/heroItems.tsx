import React from "react";
import Image from "next/image";

import { motion } from "framer-motion";

interface HeroItemProps {
  bg?: string;
  classNames?: string;
  itemImage?: string;
  imagePosition?: string;
  delay?: number;
}

const HeroItem = ({
  bg = "green",
  classNames = "",
  itemImage = "",
  imagePosition,
  delay = 0,
}: HeroItemProps) => {
  return (
    <motion.div
      initial={{
        scale: 0.975,
        opacity: 0,
      }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeIn", delay: delay }}
      className={`${classNames} absolute origin-center z-20 hidden xl:block`}
    >
      <div className="flex flex-col w-fit items-center">
        <div
          className={`mb-4 md:mb-5 overflow-hidden rounded-full ${bg} flex justify-center items-center w-[170px] h-[170px] relative`}
        >
          <Image
            alt="SellHustle"
            className="rounded-full hover:scale-110 transition duration-500 ease-in-out"
            src={`${itemImage}`}
            fill
            quality={100}
            priority
            sizes="170px"
            style={{
              objectFit: "cover",
              objectPosition: `${imagePosition}`,
            }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default HeroItem;
