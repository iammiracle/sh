import { Popover } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import type { NextPage } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { navigation } from "./constants";
import MenuDropdown from "./menuDropdown";

const Header: NextPage = () => {
  const goFeatures = (e: any, link: string) => {
    if (link === "#features") {
      e.preventDefault();
      const el = document.getElementById("features");
      const closeId = document.getElementById("custom-id");
      // click on the close button
      closeId?.click();
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <Popover>
      <div className="relative">
        <nav
          className="w-full bg-white border-gray-200 px-4 py-0 rounded"
          aria-label="Global"
        >
          <div className="container flex flex-wrap justify-between items-center mx-auto md:my-1 lg:py-1">
            <div className="flex flex-shrink-0 flex-grow items-center lg:flex-grow-0">
              <div className="flex w-full items-center justify-between md:w-auto h-max">
                <Link href="/#">
                  <span className="sr-only">SellHustle</span>
                  <img
                    alt="Sell House"
                    className="h-16 w-auto lg:h-14"
                    src="/logo.png"
                  />
                </Link>

                <div className="-mr-2 flex items-center md:hidden">
                  <Popover.Button className="inline-flex items-center justify-center rounded-md p-2 bg-white text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none focus:ring-inset">
                    <span className="sr-only">Open main menu</span>
                    <Bars3Icon className="h-8 w-8" aria-hidden="true" />
                  </Popover.Button>
                </div>
              </div>
            </div>
            <div className="hidden w-full md:block md:w-auto" id="mobile-menu">
              <ul className="flex flex-col mt-4 md:flex-row md:gap-12 md:mt-0 md:text-sm md:font-medium">
                {navigation.map((item) => {
                  if (item.dropdown) {
                    return (
                      <MenuDropdown
                        key={item.name}
                        MenuName={item.name}
                        menuDropdownItems={item.dropdown}
                      />
                    );
                  }
                  return (
                    <li key={item.name}>
                      <a
                        key={item.name}
                        href={item.href}
                        className="block py-2 pr-4 md:text-lg pl-3 text-white  md:text-gray-800 md:hover:text-gray-400 md:p-0 dark:text-white"
                      >
                        {item.name}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="rounded-full shadow hidden lg:block">
              <a
                href={`${process.env.NEXT_PUBLIC_AUTH_URL}/login/`}
                className="flex w-full items-center justify-center rounded-full border border-transparent bg-blue-600 px-7 py-2 text-base font-medium text-white hover:bg-blue-700 md:text-lg"
              >
                Login to Store
              </a>
            </div>

            <Popover.Panel
              focus
              className="fixed inset-x-0 top-0 bottom-0 z-50 origin-top-right h-scren transform p-0 transition md:hidden"
            >
              <div className="overflow-scroll bg-white h-full shadow-md ring-1 ring-black ring-opacity-5">
                <div className="flex items-center justify-between px-5 pl-4 pr-4 pt-3">
                  <div className="">
                    <img
                      className="h-[40px] w-auto"
                      src={`${process.env.NEXT_PUBLIC_ASSETS_URL}/selhustle-logo--5-_NjEdXSwHk.png`}
                      alt=""
                    />
                  </div>
                  <div className="">
                    <Popover.Button
                      id="custom-id"
                      className="flex items-center justify-center rounded-md bg-white  text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none"
                    >
                      <span className="sr-only">Close main menu</span>
                      <XMarkIcon className="h-8 w-8" aria-hidden="true" />
                    </Popover.Button>
                  </div>
                </div>
                <div className="space-y-1 h-full px-0 pt-6">
                  <div className="mb-8">
                    {navigation.map((item) => {
                      if (item.dropdown) {
                        return (
                          <MenuDropdown
                            key={item.name}
                            MenuName={item.name}
                            menuDropdownItems={item.dropdown}
                          />
                        );
                      }
                      return (
                        <a
                          key={item.name}
                          href={item.href}
                          onClick={(e) => goFeatures(e, item.href)}
                          className="mx-3 flex flex-col gap-1 rounded-md px-3 my-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                        >
                          <span className="font-bold">{item.name}</span>
                          <p className="text-xs">{item.description}</p>
                        </a>
                      );
                    })}
                  </div>

                  <div className="mx-6 mt-8 rounded-full shadow">
                    <a
                      href={`${process.env.NEXT_PUBLIC_AUTH_URL}/login/`}
                      className="flex w-full items-center justify-center rounded-full border border-transparent bg-blue-600 px-7 py-2 font-medium text-white hover:bg-blue-700 text-lg"
                    >
                      Login to Store
                    </a>
                  </div>
                </div>
              </div>
            </Popover.Panel>
          </div>
        </nav>
      </div>
    </Popover>
  );
};

export default Header;
