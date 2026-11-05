import { GetpostbyslugQuery } from "@/graphql/wpgraphql/schema";
import React from "react";
import Header from "../Common/Header";
import Links from "../Common/Links";
import Sidebar from "../Common/Sidebar";

import Hero from "./Hero/Hero";
import Main from "./Main";

interface BlogProps {
  post: GetpostbyslugQuery;
}
const Blog = ({ post }: BlogProps) => {
  return (
    <div className=" w-full  flex justify-center ">
      <div className=" w-full  max-w-[1600px] ">
        <Header />
        <Hero />
        <Links
          categories={
            post.categories?.nodes?.map((node) => ({
              name: node?.name as string,
              slug: node?.slug as string,
            })) || []
          }
        />
        <div className="w-full flex flex-col lg:flex-row  px-3  lg:px-8 xl:px-12 bg-white ">
          <Main
            post={{
              content: post.post?.content as string,
              author: {
                avatar: post.post?.author?.node?.avatar?.url as string,
                description: post.post?.author?.node?.description as string,
              },
              date: post.post?.date as string,
              featuredImage: {
                mediaItemUrl: post.post?.featuredImage?.node
                  ?.mediaItemUrl as string,
                altText: "",
              },
              slug: post.post?.slug as string,
              title: post.post?.title as string,
              categories: post.post?.categories?.nodes?.map((node) => ({
                name: node?.name as string,
              })),
            }}
          />

          <Sidebar
            blogSlugPage={true}
            quickGuides={
              post.guide?.posts?.nodes?.map((guide) => ({
                description: post.post?.excerpt as string,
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

export default Blog;
