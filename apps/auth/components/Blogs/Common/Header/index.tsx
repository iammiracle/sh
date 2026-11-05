import Image from "next/image";
import React, { Fragment, useState } from "react";
import Logo from "/public/logo.png";
import Drawer from "react-modern-drawer";

//import styles 👇
import "react-modern-drawer/dist/index.css";
import { ChevronDownIcon } from "@heroicons/react/solid";
import Link from "next/link";
// import { Drawer, Space } from 'antd'
function NavBar() {
  // const [visible, setVisible] = useState(false);
  // const showDrawer = () => {
  //     setVisible(true);
  // };

  // const onClose = () => {
  //     setVisible(false);
  // };

  const [isOpen, setIsOpen] = React.useState(false);
  const toggleDrawer = () => {
    setIsOpen((prevState) => !prevState);
  };
  return (
    <div className="px-6 md:px-12 pt-4 bg-white w-full ">
      <div className=" w-full  lg:flex md:flex justify-between items-center hidden gap-0 md:gap-x-2">
        <div className=" w-[58%] justify-between  flex items-center lg:pr-6 md:pr-6    ">
          <div className=" flex items-center ">
            <Image alt="Sell Hustle Logo" height={40} width={40} src={Logo} />
            <div className="ml-2 font-medium text-md text-primary-blue_dark_1">
              SellHustle
            </div>
          </div>
          {/* <div className=' text-black font-semibold'>Home</div> */}
          <div className="flex items-end gap-1">
            <div className="text-black font-semibold ">Features</div>
            <ChevronDownIcon height={"17px"} />
          </div>
          <div className="text-black font-semibold">Pricing</div>
          <div className="lg:flex hidden items-end gap-1">
            <div className="text-black font-semibold">Resources</div>
            <div className="font-light">
              <ChevronDownIcon height={"17px"} />
            </div>
          </div>
          <div className="lg:flex hidden text-black font-semibold">Support</div>
        </div>
        <div className="w-[42%]  ">
          <div className="hidden md:flex lg:flex justify-end  items-center font-semibold text-black gap-x-12 my-2 ">
            <div className="text-primary-blue_dark_2">
              <Link href="/login">
                <a>Login</a>
              </Link>
            </div>
            <Link href="/register">
              <a>
                <div className=" button  text-primary-blue_dark_2 font-medium bg-white hover:bg-gray-50  hover:cursor-pointer border border-primary-blue_dark_2 rounded-xl py-2 px-5 text-center">
                  Start Selling
                </div>
              </a>
            </Link>
          </div>
        </div>
      </div>
      {/* End of +md code  */}

      <div className="lg:hidden md:hidden flex items-center justify-between">
        <div className="flex items-center">
          <Image alt="Sell Hustle Logo" height={40} width={40} src={Logo} />

          <div className="ml-2 font-medium text-md text-primary-blue_dark_1">
            Sel Hustle
          </div>
        </div>
        <div>
          <div>
            <svg
              onClick={toggleDrawer}
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          {/* <!-- drawer component --> */}
          <div className="">
            {/* <Drawer height={'100vh'} placement="top" onClose={onClose} visible={visible} extra={
                            <Space>

                                <div className="text-xs text-primary-blue_dark_1">
                                    Sel Hustle
                                </div>
                                <Image
                                    alt="Sell Hustle Logo"
                                    height={40}
                                    width={40}
                                    src={Logo} />
                            </Space>
                        }>
                            <p>Some contents...</p>
                            <p>Some contents...</p>
                            <p>Some contents...</p>

                        </Drawer> */}
            <Drawer
              open={isOpen}
              onClose={toggleDrawer}
              direction="top"
              size={"100vh"}
              className="100vh"
            >
              <div>
                <div className="flex justify-between items-center  px-4 pt-6">
                  <div className="flex items-center  ">
                    <Image
                      alt="Sell Hustle Logo"
                      height={30}
                      width={30}
                      src={Logo}
                    />

                    <div className="ml-2 font-medium text-md text-primary-blue_dark_1">
                      Sel Hustle
                    </div>
                  </div>
                  <div>
                    <svg
                      onClick={toggleDrawer}
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-7 w-7 "
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </div>
                </div>
                <hr className="mt-3" />
                <div className="">
                  <div className="flex flex-col items-start  pt-5  ">
                    <div className="flex items-end gap-1 pl-5 pb-3">
                      <div className="text-black  ">Features</div>
                      <ChevronDownIcon height={"17px"} />
                    </div>
                    <hr className=" w-screen" />
                    <div className="text-black pl-5 pt-3 pb-2">Pricing</div>
                    <hr className=" w-screen" />
                    <div className="flex  items-end gap-1 pt-3 pb-2">
                      <div className="text-black pl-5">Resources</div>
                      <div className="font-light">
                        <ChevronDownIcon height={"17px"} />
                      </div>
                    </div>
                    <hr className=" w-screen" />
                    <div className="flex  text-black pl-5 pt-3 pb-2">
                      Support
                    </div>
                    <hr className="w-screen" />

                    <div className="text-black pl-5 pt-3 pb-2 hover:cursor-pointer">
                      <Link href="/login">
                        <a>Login</a>
                      </Link>
                    </div>
                    <hr className=" w-screen" />
                    <div className="text-black pl-5 pt-3 pb-2 hover:cursor-pointer">
                      <Link href="/register">
                        <a>Start Selling</a>
                      </Link>
                    </div>
                    <hr className=" w-screen" />
                  </div>
                </div>
              </div>
            </Drawer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NavBar;
