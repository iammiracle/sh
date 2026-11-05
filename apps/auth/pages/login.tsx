import Head from "next/head";
import AuthWrapper from "@/components/AuthWrapper";
import Login from "@/components/Login";

const index = () => {
  return (
    <AuthWrapper>
      <Head>
        <title>Login | SellHustle </title>
      </Head>
      <Login />
    </AuthWrapper>
  );
};

export default index;
