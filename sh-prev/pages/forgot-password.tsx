import Head from "next/head";
import AuthWrapper from "@/components/AuthWrapper";
import ResetForm from "@/components/Reset";

const index = () => {
  return (
    <AuthWrapper>
      <Head>
        <title>Forgot Password | SellHustle </title>
      </Head>
      <ResetForm />
    </AuthWrapper>
  );
};

export default index;
