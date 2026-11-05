import { setSearchTerm } from "@/redux/blog/blog.reducer";
import { useAppDispatch } from "@/redux/hooks/hooks";
import { useRouter } from "next/router";
import React, { useState } from "react";

const SearchBar = () => {
  const [searchValue, setSearchValue] = useState<string>("");
  const router = useRouter();
  /**
   *
   * Search posts by category
   */
  const dispatch = useAppDispatch();
  const handleSearch = () => {
    dispatch(setSearchTerm(searchValue));
    if (router.pathname !== "/blog") {
      router.push("/blog");
    }
  };

  return (
    <span className=" border-primary-blue_dark_2  flex h-[44px] mb-6 bg-white px-3 w-full border border-border rounded-3xl items-center">
      <input
        type={"text"}
        placeholder="Search articles"
        value={searchValue}
        onChange={(e) => {
          setSearchValue(e.target.value);
        }}
        className="w-full h-full pl-[20px] text-secondary  pr-[5px] rounded-3xl   placeholder:font-normal text-[14px]  border-0 outline-none active:border-0 active:outline-none"
      />
      <button
        disabled={searchValue.length === 0}
        onClick={handleSearch}
        className={
          "w-[25px] mr-[10px] hover:cursor-pointer h-full " +
          `${searchValue.length === 0 && "hover:cursor-not-allowed"}`
        }
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-full h-full text-primary-blue_dark_2 "
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
          />
        </svg>
      </button>
    </span>
  );
};

export default SearchBar;
