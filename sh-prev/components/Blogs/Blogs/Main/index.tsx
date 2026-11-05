import SearchBar from "../../Common/Search/SearchBar";
import ArticleCard from "./ArticleCard";
import moment from "moment";
import { useAppDispatch, useAppSelector } from "@/redux/hooks/hooks";
import { gotoPage, Ipost } from "@/redux/blog/blog.reducer";
import { Spin } from "antd";
import { useEffect, useState } from "react";

interface IndexProps {
  loading: boolean;
  searchLoading: boolean;
}

const Index = ({ loading, searchLoading }: IndexProps) => {
  /**
   * Set data
   */
  const [dataSource, setDataSource] = useState<Ipost[]>([]);
  const { posts, filter, search } = useAppSelector((state) => state.blog);

  useEffect(() => {
    if (filter.results && (filter.results.length > 0 || filter.noResults)) {
      setDataSource(filter.results);
      return;
    }
    if (search.results && (search.results.length > 0 || search.noResults)) {
      setDataSource(search.results);
      return;
    }
    setDataSource(posts);
  }, [posts, filter.results, search.results]);

  /**
   * Clean loading states
   */

  const [load, setLoad] = useState<{
    searchLoading: boolean;
    loadMoreLoading: boolean;
  }>({ loadMoreLoading: false, searchLoading: false });
  useEffect(() => {
    if (loading) {
      setLoad({
        loadMoreLoading: true,
        searchLoading: false,
      });
    } else if (searchLoading) {
      setLoad({
        loadMoreLoading: false,
        searchLoading: true,
      });
    } else {
      setLoad({
        loadMoreLoading: false,
        searchLoading: false,
      });
    }
  }, [loading, searchLoading]);

  /**
   * Handle pagination
   */
  const { hasNextPage } = useAppSelector((state) => state.blog.pagination);
  const dispatch = useAppDispatch();

  /**
   * Handle pagination
   */
  const handlePagination = () => {
    dispatch(
      gotoPage({
        fetchNext: true,
      })
    );
  };

  return (
    <div className="flex flex-col w-full lg:w-[70%] p-6">
      <section className="flex lg:hidden">
        <SearchBar />
      </section>

      {load.searchLoading && (
        <section className="w-full flex justify-center items-center my-8  ">
          <Spin />
        </section>
      )}

      {dataSource.length === 0 && !load.loadMoreLoading && !load.searchLoading && (
        <section className="my-4 w-full  flex flex-col justify-center items-center">
          <span className="">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="w-8 h-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.182 16.318A4.486 4.486 0 0012.016 15a4.486 4.486 0 00-3.198 1.318M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z"
              />
            </svg>
          </span>
          <span className="text-sm my-4">Sorry, no articles found.</span>
        </section>
      )}

      {dataSource.length > 0 && (
        <>
          <article>
            <ArticleCard
              src={dataSource[0].featuredImage.mediaItemUrl}
              articleType={
                (dataSource[0].categories &&
                  dataSource[0].categories[0].name) ||
                "unknown"
              }
              author={dataSource[0].author}
              datePublished={moment(dataSource[0].date).fromNow()}
              title={dataSource[0]?.title}
              mainArticle={true}
              slug={dataSource[0].slug}
            />
          </article>
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {dataSource?.slice(1).map((article, index) => (
              <li key={index} className="list-none">
                <ArticleCard
                  src={article.featuredImage.mediaItemUrl}
                  articleType={
                    article.categories ? article.categories[0].name : "Unknown"
                  }
                  author={article.author}
                  datePublished={moment(article.date).fromNow()}
                  title={article.title}
                  slug={article.slug}
                />
              </li>
            ))}
          </section>
          <div className="flex justify-center items-center my-7 ">
            <Pagination
              handleClick={handlePagination}
              hasNextPage={hasNextPage}
              loading={load.loadMoreLoading}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default Index;

interface PaginationProps {
  hasNextPage: boolean;
  loading: boolean;
  handleClick: () => void;
}

const Pagination = ({ hasNextPage, loading, handleClick }: PaginationProps) => {
  return (
    <div className="flex w-full justify-center items-center ">
      {hasNextPage && (
        <button
          className={`min-h-[44px] max-w-[500px] w-full mt-3 mid:mt-0 lg:mt-3 2xl:mt-0 rounded-md  transition-all duration-300 hover:saturate-[10] text-center font-bold bg-primary-blue_dark_2 text-white  `}
          onClick={() => {
            handleClick();
          }}
        >
          {!loading && <span className="">Load more</span>}
          {loading && (
            <span className="w-full flex justify-center items-center  ">
              <Spin className="spinner" />
            </span>
          )}
        </button>
      )}
    </div>
  );
};
