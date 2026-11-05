import React, { Fragment } from "react";
import { Menu, Transition } from "@headlessui/react";

const MenuDropdown = ({ MenuName, menuDropdownItems }: any) => {
  const [hover, setHover] = React.useState(false);

  const onMouseEnter = () => {
    hover ? null : setHover(true);
  };

  const onMouseLeave = () => {
    !hover ? null : setHover(false);
  };
  return (
    <>
      <Menu
        as="div"
        onMouseEnter={onMouseEnter}
        id="title"
        onMouseLeave={onMouseLeave}
        className="relative md:inline-block text-left hidden"
      >
        <div>
          <Menu.Button className="block font-bold md:font-medium pr-4 md:text-lg pl-3 text-white  md:text-gray-800 md:hover:text-gray-400 md:p-0 dark:text-white">
            {MenuName}
          </Menu.Button>
          <Transition
            as={Fragment}
            show={hover}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
          >
            <div className="absolute left-0 mt-0 z-10">
              <Menu.Items
                id="items"
                className="w-80 origin-top-right mt-4 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
              >
                <div className="py-4">
                  {menuDropdownItems.map((menuDrop: any, index: number) => (
                    <Menu.Item key={index}>
                      <a
                        href={menuDrop.link}
                        className="text-gray-700 block hover:opacity-80 cursor hover:text-black px-4 py-4 text-sm"
                      >
                        <div className="grid grid-cols-5 gap-6">
                          <div className="col-span-1 flex  items-center justify-center ">
                            <img
                              alt="SellHustle"
                              className="h-12 w-auto"
                              src={menuDrop.img}
                            />
                          </div>
                          <div className="col-span-4 flex flex-col gap-1">
                            <span className="md:block font-bold">
                              {menuDrop.title}
                            </span>
                            <span className="md:block text-gray-600 font-normal tracking-wide">
                              {menuDrop.description}
                            </span>
                          </div>
                        </div>
                      </a>
                    </Menu.Item>
                  ))}
                </div>
              </Menu.Items>
            </div>
          </Transition>
        </div>
      </Menu>
      <div className="md:hidden my-3">
        <div className="w-full border-t-[1px] my-2  border-gray-500 border-dotted" />
        <div className="mx-3 cursor-default block font-semibold rounded-md px-3 py-2 text-xs text-gray-500 hover:bg-gray-50 hover:text-gray-900">
          {MenuName.toUpperCase()}
        </div>
        <div className="mt-1">
          {menuDropdownItems.map((menuDrop: any, index: number) => (
            <a
              key={index}
              href={menuDrop.link}
              className="mx-3 text-gray-700 block hover:opacity-80 cursor hover:text-black px-3 py-2 text-sm"
            >
              <div className="grid grid-cols-5 gap-2">
                <div className="w-max flex items-center rounded-lg justify-center ">
                  <img
                    src={menuDrop.img}
                    alt={menuDrop.title}
                    height="50"
                    width="50"
                  />
                </div>
                <div className="col-span-4 flex flex-col gap-1">
                  <span className="md:block font-semibold">
                    {menuDrop.title}
                  </span>
                  <span className="md:block text-gray-600 text-xs font-normal tracking-wide">
                    {menuDrop.description}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="w-full border-t-[1px] mt-2 border-gray-500 border-dotted" />
      </div>
    </>
  );
};

export default MenuDropdown;
