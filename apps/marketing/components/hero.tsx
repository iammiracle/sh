import type { NextPage } from "next";
import { HeroItems } from ".";
import { heroFLoat } from "./constants";
import { Container } from "./container";

const Hero: NextPage = () => (
  <div className="hero relative">
    <Container className="my-auto w-full">
      {heroFLoat.map((item: any, index: number) => (
        <HeroItems
          key={item.tag}
          delay={index * 0.1}
          bg={item.bg}
          classNames={item.position}
          itemImage={item.itemImage}
          imagePosition={item.imagePosition}
        />
      ))}

      <div className="mx-auto max-w-7xl">
        <div className="relative bg-white pb-8 sm:pb-16 md:pb-20 lg:w-full lg:pb-28 xl:pb-32">
          <main className="mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6  lg:px-8">
            <div className="text-center lg:max-w-4xl lg:mx-auto">
              <h1 className="!leading-tight text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:max-w-3xl lg:mx-auto  md:text-6xl lg:text-7xl">
                <span className="block xl:inline">
                  Build a borderless and trusted hustle.
                </span>
              </h1>
              <p className="!leading-relaxed mt-3 text-base text-gray-500 sm:mx-auto sm:mt-5 sm:max-w-xl lg:max-w-full sm:text-lg md:mt-5 md:text-xl lg:text-2xl">
                No matter your hustle, with our ecommerce platform, you will
                build a trusted hustle that can attract customers and sales
                anywhere.
              </p>
              <div className="mt-5 sm:mt-8 sm:flex sm:justify-center">
                <div className="rounded-full shadow">
                  <a
                    href={`${process.env.NEXT_PUBLIC_AUTH_URL}/register/`}
                    className="flex w-full items-center justify-center rounded-full border border-transparent bg-blue-600 font-medium text-white hover:bg-blue-700 py-3 px-10 text-lg"
                  >
                    Start your Hustle
                  </a>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-3">
                  <a
                    href="#"
                    className="flex w-full items-center justify-center rounded-full border-black border-2 bg-transparent font-medium text-black-700 hover:bg-black-100 py-3 px-10 text-lg"
                  >
                    Watch video tutorial
                  </a>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </Container>
  </div>
);

export default Hero;
