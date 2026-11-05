import Blogs from "@/components/Blogs/Blogs";
import { GetblogpageDocument, GetblogpageQuery } from "@/graphql/wpgraphql/schema";
import client, { WPGRAPHQL } from "config/apollo-client";
import { GetStaticProps } from "next";
import Head from "next/head";
import React from "react";

interface IndexProps {
  posts: GetblogpageQuery;
}

const index = ({ posts }: IndexProps) => {
  return (
    <>
      <>
        <Head>
          <title>Blogs | SellHustle </title>
          <meta
            content="Sellhustle is an easy to use eCommerce platform for any hustle who wants to sell online"
            name="description"
          />
          <meta property="og:type" content="website" />
          <meta property="og:image" content={""} />
          <meta property="og:url" content={""} />
          <meta
            property="og:title"
            content="Start selling with Sellhustle today."
          />
          <meta
            property="og:description"
            content="Sellhustle is an easy to use eCommerce platform for any hustle who wants to sell online"
          />
          <meta property="twitter:card" content="summary_large_image" />
          <meta property="twitter:site" content="" />

          <meta
            property="twitter:title"
            content="Start selling with Sellhustle today."
          />
          <meta
            property="twitter:description"
            content="Sellhustle is an easy to use eCommerce platform for any hustle who wants to sell online."
          />
          <meta property="twitter:image" content="" />
        </Head>
      </>
      <>
        <Blogs posts={posts} />
      </>
    </>
  );
};

export default index;

export const getStaticProps: GetStaticProps = async ({}) => {
  try {
    const { data } = await client.query<GetblogpageQuery>({
      query: GetblogpageDocument,
      context: { clientName: WPGRAPHQL },
      variables: {
        first: 2,
      },
    });

    return {
      props: {
        posts: data,
      },
      notFound: !data.posts,
      revalidate: 10,
    };
  } catch (error) {
    // WordPress unreachable: don't fail the build; ISR retries after revalidate.
    console.error("getStaticProps: failed to fetch blog page", error);
    return { notFound: true, revalidate: 10 };
  }
};
