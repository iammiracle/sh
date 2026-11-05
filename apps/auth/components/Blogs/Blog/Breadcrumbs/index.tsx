import Link from "next/link";
import React from "react";

interface BreadCrumbsProps {
  title: string;
}
const BreadCrumbs = ({ title }: BreadCrumbsProps) => {
  return (
    <div className="w-full border-b border-border py-5   flex items-center flex-wrap text-base">
      <Link passHref href={"/"}>
        <span className="hover:cursor-pointer hover:text-black">Home</span>
      </Link>
      <span>
        <Arrow />
      </span>
      <Link passHref href={"/blog"}>
        <span className="hover:cursor-pointer hover:text-black">
          Sellhustle blog
        </span>
      </Link>
      <span>
        <Arrow />
      </span>
      <span>{title}</span>
    </div>
  );
};

export default BreadCrumbs;

const Arrow = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className="w-4 h-4 mx-3"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.25 4.5l7.5 7.5-7.5 7.5"
      />
    </svg>
  );
};
