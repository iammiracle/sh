import { setFilterTerm } from "@/redux/blog/blog.reducer";
import { useAppDispatch } from "@/redux/hooks/hooks";
import { Collapse } from "antd";
import { useRouter } from "next/router";

import React, { useState } from "react";
const { Panel } = Collapse;

interface LinksProps {
  categories: {
    name: string;
    slug: string;
  }[];
}

const Links = ({ categories }: LinksProps) => {
  const [dataSource] = useState<
    {
      name: string;
      slug: string;
    }[]
  >(() => {
    return [
      { name: "Latest Articles", slug: "LatestArticles" },
      ...categories,
    ].slice(0, 8);
  });

  /**
   *
   * Filter posts by category
   */
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleFilter = (id: string) => {
    dispatch(setFilterTerm(id));
    if (router.pathname !== "/blog") {
      router.push("/blog");
    }
  };

  return (
    <div className="w- py-2  border-b border-border  ">
      <section className="hidden md:flex flex-wrap justify-between    px-3 md:px-12 ">
        {dataSource.map((category) => (
          <li
            className="list-none text-base font-semibold hover:cursor-pointer m-3 "
            key={category.slug}
            onClick={() => handleFilter(category.slug)}
          >
            <span className={` m-3 hover:text-black`}>{category.name}</span>
          </li>
        ))}
      </section>
      <section className=" px-3 flex items-center  md:hidden  ">
        <Collapse
          collapsible="header"
          defaultActiveKey={["1"]}
          bordered={false}
          className="links__collapse"
          expandIconPosition="end"
        >
          <Panel header="Latest Articles" key="1">
            <section className="flex flex-col ">
              {dataSource.map((category, index) => (
                <li
                  className="list-none text-base  font-semibold hover:cursor-pointer my-3 "
                  key={index}
                >
                  <span
                    className={`  
                    my-3 hover:text-black`}
                  >
                    {category.name}
                  </span>
                </li>
              ))}
            </section>
          </Panel>
        </Collapse>
      </section>
    </div>
  );
};

export default Links;
