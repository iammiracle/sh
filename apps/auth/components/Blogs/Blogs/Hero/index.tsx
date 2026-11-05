import Link from "next/link";
import SubmitButton from "@/components/common/SubmitButton";

const BlogsHero = () => {
  return (
    <div className=" flex  min-h-[300px]   ">
      <div className="px-6 md:px-12 md:pl-24 xl:pl-32 2xl:pl-36   w-full md:w-[58%] pb-5 bg-white">
        <div className="flex flex-col  lg:pr-12  pt-7 ">
          <div className="lg:space-y-8 space-y-4 mid:space-y-2 ">
            <div className="font-bold lg:text-5xl text-xl mid:leading-[38px]  text-black space-y-2 lg:space-y-3">
              <div>Start selling with </div>
              <div>Sellhustle today.</div>
            </div>
            <div>
              <div className="font-medium font-sans text-sm lg:w-96 leading-relaxed">
                Sellhustle is an easy to use eCommerce platform for any hustle
                who wants to sell online
              </div>
            </div>
            <div className="border rounded-2xl bg-primary-blue_light_6   md:flex lg:flex items-center justify-around w-full max-w-[500px]">
              <Link href="/register" passHref>
                <SubmitButton title="Start Selling" />
              </Link>
            </div>
          </div>
        </div>
        <div />
      </div>
      <div className=" md:w-[42%] bg-blue-400  hidden md:flex flex-col  justify-center items-center">
        <img
          className="w-full h-full object-cover "
          src="https://cdn.shopify.com/shopifycloud/brochure/assets/content-marketing/blog/blog_header/redesign/blog-small-f762e930800601f37e2bf24a51825b826a5cd8ba71c095764c846fb6bc8392e3.jpg"
        />
      </div>
    </div>
  );
};

export default BlogsHero;
