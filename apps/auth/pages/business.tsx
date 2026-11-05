import Head from "next/head";
import AuthWrapper from "@/components/AuthWrapper";
import Business from "@/components/Business/";
import AuthComponent from "@/components/Auth";

const BusinessRegistration = () => {
  return (
    <AuthComponent>
      <AuthWrapper>
        <Head>
          <title>Business Registration | SellHustle </title>
        </Head>
        <Business />
      </AuthWrapper>
    </AuthComponent>
  );
};

export default BusinessRegistration;
