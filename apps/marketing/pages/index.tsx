import type { NextPage } from "next";
import Head from "next/head";
import {
  Header,
  Footer,
  Hero,
  Demo,
  Testimonial,
  WhatWeDo,
  Partner,
  Banner,
} from "../components";
import "@splidejs/react-splide/css";
import React from "react";

const Home: NextPage = () => {
  return (
    <>
      <Head>
        <title>SellHustle</title>
      </Head>

      <main className="w-full overflow-hidden">
        <Banner />
        <Header />
        <Hero />
        <Demo />
        <WhatWeDo />

        <Testimonial />
        <Footer />
      </main>
    </>
  );
};

export default Home;
