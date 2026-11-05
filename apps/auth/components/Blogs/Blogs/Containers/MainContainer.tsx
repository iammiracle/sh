import Message from "@/components/common/Message";
import {
  GetblogpageQuery,
  GetblogsQuery,
  useGetblogsLazyQuery,
} from "@/graphql/wpgraphql/schema";
import {
  cleanUpBlog,
  setBlogPosts,
  setPagination,
} from "@/redux/blog/blog.reducer";
import { useAppDispatch, useAppSelector } from "@/redux/hooks/hooks";
import { WPGRAPHQL } from "config/apollo-client";
import React, { useEffect, useState } from "react";
import Main from "../Main";

interface MainContainerProps {
  posts: GetblogpageQuery;
}
const MainContainer = ({ posts }: MainContainerProps) => {
  const [loading, setLoading] = useState<{
    searchLoading: boolean;
    loadMoreLoading: boolean;
  }>({ loadMoreLoading: false, searchLoading: false });

  const { endCursor, fetchNext } = useAppSelector(
    (state) => state.blog.pagination
  );

  const dispatch = useAppDispatch();

  /**
   * Get posts from function
   */
  const getPosts = ({ posts }: GetblogsQuery) => {
    const nodes = posts?.edges?.map((edge) => edge?.node) || [];
    return nodes.map((node) => ({
      author: node?.author?.node?.name as string,
      date: node?.date as string,
      featuredImage: {
        altText: node?.featuredImage?.node?.altText as string,
        mediaItemUrl: node?.featuredImage?.node?.mediaItemUrl as string,
      },
      slug: node?.slug as string,
      title: node?.title as string,
      categories:
        (node?.categories?.nodes &&
          node?.categories?.nodes.map((node) => ({
            name: node?.name as string,
          }))) ||
        [],
    }));
  };

  /**
   * Set pages in state
   */

  const articles = useAppSelector((state) => state.blog.posts);
  useEffect(() => {
    if (articles.length === 0) {
      dispatch(
        setPagination({
          endCursor: posts.posts?.pageInfo?.endCursor as string,
          hasNextPage: posts.posts?.pageInfo?.hasNextPage as boolean,
          fetchNext: false,
        })
      );
      const nodes = posts?.posts?.edges?.map((edge) => edge?.node) || [];

      dispatch(
        setBlogPosts({
          value: nodes.map((node) => ({
            author: node?.author?.node?.name as string,
            date: node?.date as string,
            featuredImage: {
              altText: node?.featuredImage?.node?.altText as string,
              mediaItemUrl: node?.featuredImage?.node?.mediaItemUrl as string,
            },
            slug: node?.slug as string,
            title: node?.title as string,
            categories:
              (node?.categories?.nodes &&
                node?.categories?.nodes.map((node) => ({
                  name: node?.name as string,
                }))) ||
              [],
          })),
          clearBlogs: true,
          resultsFor: "pagination",
        })
      );
    }
  }, []);

  /**
   * Fetch the next posts<pagination>
   */

  const [fetchPosts] = useGetblogsLazyQuery({
    onError: (error) => {
      setLoading({ loadMoreLoading: false, searchLoading: false });
      Message.error(error.message);
    },
    onCompleted: (data) => {
      const { posts } = data;
      if (posts) {
        setLoading({ loadMoreLoading: false, searchLoading: false });
        dispatch(cleanUpBlog());
        dispatch(
          setPagination({
            endCursor: posts.pageInfo?.endCursor as string,
            hasNextPage: posts.pageInfo?.hasNextPage as boolean,
            fetchNext: false,
          })
        );

        dispatch(
          setBlogPosts({ value: getPosts(data), resultsFor: "pagination" })
        );
      }
    },
    context: {
      clientName: WPGRAPHQL,
    },
  });

  const { filter, search } = useAppSelector((state) => state.blog);
  useEffect(() => {
    /**
     * Check if pagination is for search or filters or for general articles
     */
    if (fetchNext) {
      // Paginate filter
      setLoading({ loadMoreLoading: true, searchLoading: false });
      if (filter.results.length > 0) {
        fetchPosts({
          variables: {
            after: endCursor,
            first: 2,
            where: {
              categoryName: filter.categorySlug,
            },
          },
          onCompleted: (data) => {
            const { posts } = data;
            setLoading({ loadMoreLoading: false, searchLoading: false });
            dispatch(cleanUpBlog());
            dispatch(
              setPagination({
                endCursor: posts?.pageInfo?.endCursor as string,
                hasNextPage: posts?.pageInfo?.hasNextPage as boolean,

                fetchNext: false,
              })
            );
            dispatch(
              setBlogPosts({ value: getPosts(data), resultsFor: "filter" })
            );
          },
        });
        return;
      }
      if (search.results.length > 0) {
        fetchPosts({
          variables: {
            after: endCursor,
            first: 2,
            where: {
              search: search.searchTerm,
            },
          },
          onCompleted: (data) => {
            const { posts } = data;
            setLoading({ loadMoreLoading: false, searchLoading: false });
            dispatch(cleanUpBlog());
            dispatch(
              setPagination({
                endCursor: posts?.pageInfo?.endCursor as string,
                hasNextPage: posts?.pageInfo?.hasNextPage as boolean,

                fetchNext: false,
              })
            );
            dispatch(
              setBlogPosts({ value: getPosts(data), resultsFor: "search" })
            );
          },
        });
        return;
      }

      fetchPosts({
        variables: {
          after: endCursor,
          first: 2,
        },
      });
    }
  }, [fetchNext]);

  /**
   * Search posts
   */

  const { searchTerm } = useAppSelector((state) => state.blog.search);
  useEffect(() => {
    if (searchTerm && searchTerm.length > 0) {
      setLoading({ loadMoreLoading: false, searchLoading: true });

      fetchPosts({
        variables: {
          first: 2,
          where: {
            search: searchTerm,
          },
        },
        onCompleted: (data) => {
          const { posts } = data;
          setLoading({ loadMoreLoading: false, searchLoading: false });
          dispatch(cleanUpBlog());
          dispatch(
            setPagination({
              endCursor: posts?.pageInfo?.endCursor as string,
              hasNextPage: posts?.pageInfo?.hasNextPage as boolean,

              fetchNext: false,
            })
          );
          dispatch(
            setBlogPosts({ value: getPosts(data), resultsFor: "search" })
          );
        },
        // To make sure the onCompleted cb is invoked. Apollo<BUG>: onCompleted is not called if results are from cache
        fetchPolicy: "cache-and-network",
      });
    }
  }, [searchTerm]);

  /**
   * Filter posts
   */

  const { categorySlug } = useAppSelector((state) => state.blog.filter);
  useEffect(() => {
    if (categorySlug && categorySlug.length > 0) {
      //Latest articles
      if (categorySlug === "LatestArticles") {
        dispatch(
          setPagination({
            endCursor: "",
          })
        );
        fetchPosts({
          variables: {
            //  Maintain the original number of posts already fetched. Fetch directly from apollo for a fresh endCursor.
            first: articles.length,
          },
          // Fetch from server directly instead of relying  on the cache<redux> to prevent endCursor based mismatches
          onCompleted: (data) => {
            const { posts } = data;
            setLoading({ loadMoreLoading: false, searchLoading: false });
            dispatch(cleanUpBlog());
            dispatch(
              setPagination({
                endCursor: posts?.pageInfo?.endCursor as string,
                hasNextPage: posts?.pageInfo?.hasNextPage as boolean,
                fetchNext: false,
              })
            );
            dispatch(
              setBlogPosts({
                resultsFor: "pagination",
                value: getPosts(data),
                clearBlogs: true,
              })
            );
          },
          // To make sure the onCompleted cb is invoked. Apollo<BUG>: onCompleted is not called if results are from cache
          fetchPolicy: "cache-and-network",
        });
        return;
      }

      setLoading({ loadMoreLoading: false, searchLoading: true });
      fetchPosts({
        variables: {
          first: 2,
          where: {
            categoryName: categorySlug,
          },
        },
        onCompleted: (data) => {
          const { posts } = data;
          setLoading({ loadMoreLoading: false, searchLoading: false });
          dispatch(cleanUpBlog());
          dispatch(
            setPagination({
              endCursor: posts?.pageInfo?.endCursor as string,
              hasNextPage: posts?.pageInfo?.hasNextPage as boolean,
              fetchNext: false,
            })
          );
          dispatch(
            setBlogPosts({ resultsFor: "filter", value: getPosts(data) })
          );
        },
        // To make sure the onCompleted cb is invoked. Apollo<BUG>: onCompleted is not called if results are from cache
        fetchPolicy: "cache-and-network",
      });
    }
  }, [categorySlug]);

  return (
    <Main
      searchLoading={loading.searchLoading}
      loading={loading.loadMoreLoading}
    />
  );
};

export default MainContainer;
