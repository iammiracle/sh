import React from "react";
import BreadCrumbs from "../Breadcrumbs";
import moment from "moment";

interface Ipost {
  date: string;
  slug: string;
  content: string;
  title: string;
  categories?: {
    name: string;
  }[];
  author: {
    description: string;
    avatar: string;
  };
  featuredImage: {
    altText: string;
    mediaItemUrl: string;
  };
}

interface IndexProps {
  post: Ipost;
}

const index = ({ post }: IndexProps) => {
  return (
    <div className="w-full lg:w-[70%] pr-3 lg:pr-12">
      <span className="pl-5 w-full flex flex-wrap">
        <BreadCrumbs title={post.title} />
      </span>
      <div className=" p-5 flex flex-col ">
        <div className="mb-5 text-lg xs:text-xl text-black font-bold">
          {post.title}
        </div>
        <div className="flex w-full my-5 border-t border-border pt-5 text-base">
          <section className="flex items-center mb-1">
            <span>
              <span>{moment(post.date).fromNow()}</span>
            </span>
            <span className="mx-1 rounded-full bg-gray-300 h-1 w-1"></span>
            <span className="text-primary-blue_dark_2">
              {post.categories && post?.categories[0].name}
            </span>
          </section>
        </div>

        {post.featuredImage.mediaItemUrl && (
          <section className="w-full overflow-hidden">
            <img
              src={post.featuredImage.mediaItemUrl}
              className=" w-full h-full object-cover hover:scale-[1.02] duration-300 "
              alt=""
            />
          </section>
        )}
        <section
          className="blog__content "
          dangerouslySetInnerHTML={{ __html: post.content as string }}
        ></section>
        <section className="w-full flex flex-col md:flex-row justify-around items-start border-t border-border mt-5 mb-20 pt-10">
          <span className="h-[144px] w-[144px] ">
            <img
              src={post.author.avatar}
              alt=""
              className="w-full h-full object-cover rounded-[50%]"
            />
          </span>
          <span className="flex flex-col justify-start w-[70%]">
            <span className="font-semibold text-black text-md ">
              About the author
            </span>
            <span className="text-[#212326] mt-2 text-[18px]">
              {post.author.description}
            </span>
          </span>
        </section>
      </div>
    </div>
  );
};

export default index;
