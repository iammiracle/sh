import React from "react";
import BlogsHero from "./Hero";

import Sidebar from "../Common/Sidebar";
import Links from "../Common/Links";
import Header from "../Common/Header";
import { GetblogpageQuery } from "@/graphql/wpgraphql/schema";
import MainContainer from "./Containers/MainContainer";

interface BlogsProps {
  posts: GetblogpageQuery;
}
const Blogs = ({ posts }: BlogsProps) => {
  return (
    <div className=" max-w-screen w-full flex justify-center ">
      <div className="w-full max-w-[1600px] ">
        <Header />
        <BlogsHero />
        <Links
          categories={
            posts.categories?.nodes?.map((node) => ({
              name: node?.name as string,
              slug: node?.slug as string,
            })) || []
          }
        />
        <div className="flex flex-col lg:flex-row px-3 lg:px-12 w-full ">
          <MainContainer posts={posts} />
          <Sidebar
            quickGuides={
              posts.guide?.posts?.nodes?.map((guide) => ({
                description: guide?.excerpt as string,
                slug: guide?.slug as string,
                title: guide?.title as string,
              })) || []
            }
          />
        </div>
      </div>
    </div>
  );
};

export default Blogs;
