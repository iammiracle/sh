import type { NextPage } from "next";
import Head from "next/head";
import { Header, Footer, Testimonial } from "../components";
import "@splidejs/react-splide/css";
import { Container } from "../components/container";

const About: NextPage = () => {
  return (
    <>
      <Head>
        <title>SellHustle</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="w-full overflow-hidden">
        <Header />
        <div className=" about-header">
          <Container bg="none" className="max-w-3xl">
            <div className="py-6 md:pb-20  text-white">
              <h2 className="!leading-tight text-4xl font-bold lg:font-extrabold lg:text-5xl mb-12 text-center">
                <span className="md:block">About Us</span>
              </h2>
              <h2 className="!leading-tight text-2xl font-semibold md:text-3xl md:font-semi-bold lg:text-3xl mb-4 text-center">
                <span className="md:block">
                  We believe every hustler needs should be able to participate
                  and thrive in the economy.
                </span>
              </h2>
            </div>
          </Container>
        </div>

        <Container className="max-w-3xl mx-auto text-justify">
          <div>
            <p className="text-base md:text-lg mb-6 !leading-relaxed">
              SellHustle started in 2021, with the goal of easing the stress of
              owning an ecommerce website. Before now, we started with building
              ecommerce websites for our customers, we provided robust ecommerce
              solutions to customers, but the cost of hosting, and simplicity
              became a problem within Small Medium Enterprises.
            </p>
            <p className="text-base md:text-lg mb-6 !leading-relaxed">
              Every businesses which we call hustlers needs an online presence.
              So whether you&apos;re starting an online business from scratch, or you
              have started but don&apos;t have a professional online presence, then
              SellHustle is for you. Entrepreneurs can build websites that
              customers love to visit and shop. Our powerful tools make it easy
              to build a professional, mobile-optimized site and grow your
              business with integrated marketing and advanced analytics.
            </p>
            <p className="text-base md:text-lg mb-6 !leading-relaxed">
              We also help you tackle the manual hassles of running a successful
              online store by simplifying shipping, taxes, and inventory
              management. SellHustle customers can easily sell anywhere and
              everywhere.
            </p>
            <p className="text-base md:text-lg mb-6 !leading-relaxed">
              Here is a massive opportunity in front of us. We’re building a
              business that is big, meaningful, and lasting. And we are helping
              businesses in Africa do the same.
            </p>
          </div>
        </Container>

        <Testimonial />
        <Footer />
      </main>
    </>
  );
};

export default About;
