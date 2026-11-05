import Head from "next/head";
import AuthWrapper from "@/components/AuthWrapper";
import EmailVerification from "@/components/EmailVerification/";
import AuthComponent from "@/components/Auth";

const registration = () => {
  return (
    <AuthComponent>
      <AuthWrapper>
        <Head>
          <title>Verify Phone Number | SellHustle </title>
        </Head>
        <EmailVerification />
      </AuthWrapper>
    </AuthComponent>
  );
};

export default registration;
