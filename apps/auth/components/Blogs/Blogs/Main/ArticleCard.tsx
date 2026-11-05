import Router from "next/router";
import React from "react";

interface ArticleCardProps {
  src: string;
  articleType: string;
  title: string;
  author: string;
  datePublished: string;
  mainArticle?: boolean;
  slug: string;
}

const ArticleCard = ({
  articleType,
  author,
  datePublished,
  src,
  title,
  mainArticle,
  slug,
}: ArticleCardProps) => {
  /**
   * To be improved to handle routing for categories and author pages
   */
  const handleClick = () => {
    Router.push("/blog/" + slug);
  };
  return (
    <div className="flex flex-col items-baseline">
      <section
        onClick={handleClick}
        className={`w-full overflow-hidden ${
          mainArticle ? "max-h-[480px]" : "max-h-[220px]"
        }`}
      >
        <img
          src={src}
          className="hover:cursor-pointer w-full h-full object-cover hover:scale-[1.02] duration-300 "
          alt=""
        />
      </section>
      <span className="hover:cursor-pointer text-primary-blue_dark_2 mt-1">
        {articleType}
      </span>
      <span
        onClick={handleClick}
        className={`hover:cursor-pointer font-semibold my-1 text-black hover:underline ${
          mainArticle ? "text-lg" : "text-sm"
        }`}
      >
        {title}
      </span>
      <div
        className={`${mainArticle ? "mb-10" : "mb-7"} flex items-center h-full`}
      >
        <span>
          by{" "}
          <span className="text-primary-blue_dark_2 hover:cursor-pointer">
            {author}
          </span>
        </span>
        <span className="mx-1 rounded-full bg-gray-300 h-1 w-1"></span>
        <span>{datePublished}</span>
      </div>
    </div>
  );
};

export default ArticleCard;
