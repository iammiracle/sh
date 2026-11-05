import { Collapse } from "antd";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import SearchBar from "../Search/SearchBar";
import Subscribe from "../Subsribe";
const { Panel } = Collapse;

interface QuickGuide {
  title: string;
  slug: string;
  description: string;
}

interface SidebarProps {
  blogSlugPage?: boolean;
  quickGuides: QuickGuide[];
}

const Sidebar = ({ blogSlugPage, quickGuides }: SidebarProps) => {
  const router = useRouter();

  // Only set the description field client side. Causes hydration mismatch if rendered on the server/ during builds.

  const [render, setRender] = useState(false);
  useEffect(() => {
    setRender(true);
  }, []);

  return (
    <div className="w-full  lg:w-[30%]  p-3 md:p-6 mb-10 ">
      <section className={`${blogSlugPage && "lg:mt-8 "}`}>
        <SearchBar />
      </section>

      {/* Displays on devices larger than md */}
      <section className="hidden md:flex flex-col ">
        <span className="font-bold text-sm text-black mt-3">
          QUICKSTART GUIDES
        </span>
        <div className="flex flex-col">
          {quickGuides.map((guide, index) => (
            <li
              key={index}
              onClick={() => {
                router.push("/blog/" + guide.slug);
              }}
              className="border-b border-border py-3 flex flex-col hover:cursor-pointer "
            >
              {
                <span className="text-black text-sm font-semibold my-3 hover:underline">
                  {guide.title}
                </span>
              }

              {render && (
                <span
                  className="blog__sidebar__quickLink"
                  dangerouslySetInnerHTML={{
                    __html: guide.description,
                  }}
                />
              )}
            </li>
          ))}
        </div>
      </section>
      {/* Displays on devices smaller than md */}
      <section className="flex md:hidden">
        <Collapse
          collapsible="header"
          defaultActiveKey={["1"]}
          bordered={false}
          className="blog__sidebar_collapse"
          expandIconPosition="end"
        >
          <Panel header="QUICKSTART GUIDES" key="1">
            <section className="flex flex-col">
              <div className="flex flex-col">
                {quickGuides.map((guide, index) => (
                  <li
                    key={index}
                    onClick={() => {
                      router.push("/blog/" + guide.slug);
                    }}
                    className="border-b border-border py-3 flex flex-col hover:cursor-pointer "
                  >
                    <span className="text-black text-sm font-semibold my-3 hover:underline">
                      {guide.title}
                    </span>
                    {render && (
                      <span
                        className="blog__sidebar__quickLink"
                        dangerouslySetInnerHTML={{
                          __html: guide.description,
                        }}
                      />
                    )}
                  </li>
                ))}
              </div>
            </section>
          </Panel>
        </Collapse>
      </section>
      {/* Displays on devices larger than md */}
      {/* Temporarily disable popular articles */}
      {/* <section className="hidden md:flex flex-col ">
        <span className="font-bold text-sm text-black mt-6">POPULAR</span>
        <div className="flex flex-col">
          {popularArticles.map((article, index) => (
            <li
              className="border-b border-border py-3 flex flex-col hover:cursor-pointer"
              key={index}
              onClick={() => {
                router.push(article.url);
              }}
            >
              <span className="text-black text-sm  my-3 hover:underline">
                {article.title}
              </span>
            </li>
          ))}
        </div>
        <span className="hover:cursor-pointer h-fit text-primary-blue_dark_3 text-sm my-5  w-full flex ">
          <span className="hover:text-[19px]">
            View more popular blog posts
          </span>
        </span>
      </section>
     
      <section className="flex md:hidden">
        <Collapse
          collapsible="header"
          defaultActiveKey={["1"]}
          bordered={false}
          className="blog__sidebar_collapse"
          expandIconPosition="end"
        >
          <Panel header="POPULAR" key="1">
            <section className="flex flex-col ">
              <div className="flex flex-col">
                {popularArticles.map((article, index) => (
                  <li
                    className="border-b border-border py-3 flex flex-col hover:cursor-pointer"
                    key={index}
                    onClick={() => {
                      router.push(article.url);
                    }}
                  >
                    <span className="text-black text-sm  my-3 hover:underline">
                      {article.title}
                    </span>
                  </li>
                ))}
              </div>
              <span className="hover:cursor-pointer text-primary-blue_dark_3 text-sm my-3 hover:scale-x-105 w-full ">
                View more popular blog posts
              </span>
            </section>
          </Panel>
        </Collapse>
      </section>
      */}
      <section className="hidden lg:flex md:sticky md:top-10 mt-5">
        <Subscribe />
      </section>
    </div>
  );
};

export default Sidebar;
