import Head from "next/head";
import AuthWrapper from "@/components/AuthWrapper";
import Register from "@/components/Register";

const register = () => {
  return (
    <AuthWrapper>
      <Head>
        <title>Register | SellHustle </title>
      </Head>
      <Register />
    </AuthWrapper>
  );
};

export default register;
