import Blog from "@/components/Blogs/Blog";
import {
  GetallslugsDocument,
  GetallslugsQuery,
  GetpostbyslugDocument,
  GetpostbyslugQuery,
} from "@/graphql/wpgraphql/schema";
import client, { WPGRAPHQL } from "config/apollo-client";
import { GetStaticProps } from "next";
import Head from "next/head";
import React from "react";

const index = ({ post }: { post: GetpostbyslugQuery }) => {
  return (
    <>
      <>
        <Head>
          <title>
            {post?.post?.title ? post.post.title : "Blog | SellHustle"}
          </title>
          <meta
            name="description"
            content={
              (post.post?.terms?.nodes &&
                post?.post?.terms?.nodes[0]?.description) ||
              "Sellhustle is an easy to use eCommerce platform for any hustle who wants to sell online."
            }
          />
          <meta property="og:type" content="article" />
          <meta
            property="og:image"
            content={post.post?.featuredImage?.node?.mediaItemUrl as string}
          />
          <meta property="og:url" content={""} />
          <meta property="og:title" content={post?.post?.title as string} />
          <meta
            property="og:description"
            content={
              (post.post?.terms?.nodes &&
                post?.post?.terms?.nodes[0]?.description) ||
              "Sellhustle is an easy to use eCommerce platform for any hustle who wants to sell online."
            }
          />
          <meta property="twitter:card" content="summary_large_image" />
          <meta property="twitter:site" content="" />

          <meta
            property="twitter:title"
            content={post?.post?.title as string}
          />
          <meta
            property="twitter:description"
            content="Sellhustle is an easy to use eCommerce platform for any hustle who wants to sell online."
          />
          <meta property="twitter:image" content="" />
        </Head>
      </>
      <>
        <Blog post={post} />
      </>
    </>
  );
};

export default index;

export async function getStaticPaths() {
  let data: GetallslugsQuery | undefined;
  try {
    ({ data } = await client.query<GetallslugsQuery>({
      query: GetallslugsDocument,
      context: { clientName: WPGRAPHQL },
    }));
  } catch (error) {
    // WordPress unreachable at build time: don't fail the build, render posts on demand instead.
    console.error("getStaticPaths: failed to fetch blog slugs", error);
    return { paths: [], fallback: "blocking" };
  }

  let paths: {
    params: {
      slug: string;
    };
  }[] = [];

  if (data && data.posts && data.posts.nodes) {
    paths = data.posts.nodes.map((node) => ({
      params: { slug: node?.slug as string },
    }));
  }

  // We'll pre-render only these paths at build time.
  // { fallback: false } means other routes should 404.
  return { paths, fallback: false };
}

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const slug = params?.slug;

  try {
    const { data } = await client.query<GetpostbyslugQuery>({
      query: GetpostbyslugDocument,
      variables: {
        slug: slug as string,
      },
      context: { clientName: WPGRAPHQL },
    });

    return { props: { post: data }, revalidate: 10, notFound: !data.post };
  } catch (error) {
    console.error(`getStaticProps: failed to fetch blog post "${slug}"`, error);
    return { notFound: true, revalidate: 10 };
  }
};
