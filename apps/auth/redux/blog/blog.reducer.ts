import { createSlice } from "@reduxjs/toolkit";

interface IPagination {
  hasNextPage: boolean;
  endCursor: string | null;
  fetchNext: boolean;
}

export interface Ipost {
  date: string;
  slug: string;
  title: string;
  categories?: {
    name: string;
  }[];
  author: string;
  featuredImage: {
    altText: string;
    mediaItemUrl: string;
  };
}

interface ISearch {
  searchTerm: string;
  results: Ipost[];
  noResults: boolean;
}

/**
 * UI currently supports filtering by category
 */
interface IFilter {
  categorySlug: string;
  results: Ipost[];
  noResults: boolean;
}

const initialState = {
  pagination: <IPagination>{
    endCursor: null,
    hasNextPage: false,

    fetchNext: false,
  },
  search: <ISearch>{
    searchTerm: "",
    results: [],
    noResults: false,
  },
  filter: <IFilter>{
    categorySlug: "",
    results: [],
    noResults: false,
  },
  posts: <Ipost[]>[],
};

const blogSlice = createSlice({
  name: "blog",
  initialState,
  reducers: {
    setPagination: (state, payload: { payload: Partial<IPagination> }) => {
      state.pagination = { ...state.pagination, ...payload.payload };
    },
    gotoPage: (state, payload: { payload: Partial<IPagination> }) => {
      state.pagination = { ...state.pagination, ...payload.payload };
    },
    cleanUpBlog: (state) => {
      state.pagination.fetchNext = false;
    },
    setFilterTerm: (state, payload: { payload: string }) => {
      if (state.filter.categorySlug !== payload.payload) {
        state.filter.results = [];
      }
      state.filter.categorySlug = payload.payload;
    },

    setSearchTerm: (state, payload: { payload: string }) => {
      if (state.search.searchTerm !== payload.payload) {
        state.search.results = [];
      }
      state.search.searchTerm = payload.payload;
    },
    setBlogPosts: (
      state,
      payload: {
        payload: {
          value: Ipost[];
          clearBlogs?: boolean;
          resultsFor: "search" | "filter" | "pagination";
        };
      }
    ) => {
      /**
       * Do not include already existing blogs.
       */

      if (payload.payload.resultsFor === "filter") {
        state.filter.results = [
          ...state.filter.results,
          ...payload.payload.value,
        ];
        if (payload.payload.value.length === 0) {
          state.filter.noResults = true;
        }
        return;
      }
      if (payload.payload.resultsFor === "search") {
        state.search.results = [
          ...state.search.results,
          ...payload.payload.value,
        ];
        if (payload.payload.value.length === 0) {
          state.search.noResults = true;
        }
        return;
      }
      if (payload.payload.resultsFor === "pagination") {
        // Clear filter and search states
        state.search.results = [];
        state.search.noResults = false;
        state.filter.noResults = false;
        state.filter.results = [];
        state.search.searchTerm = "";
        state.filter.categorySlug = "";
        if (payload.payload.clearBlogs) {
          state.posts = payload.payload.value;
          return;
        }
        state.posts = [...state.posts, ...payload.payload.value];
      }
    },
  },
});

const { actions, reducer } = blogSlice;
export const {
  setPagination,
  gotoPage,
  cleanUpBlog,
  setSearchTerm,
  setFilterTerm,
  setBlogPosts,
} = actions;
export default reducer;
