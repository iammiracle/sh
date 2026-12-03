import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import { gql, useMutation } from "@apollo/client";
import AuthWrapper from "@/components/AuthWrapper";
import AuthHeader from "@/components/common/AuthHeader";
import FormHeader from "@/components/common/FormHeader";

const VERIFY_EMAIL = gql`
  mutation VerifyEmail($uid: String!, $token: String!) {
    emailConfirmation(uid: $uid, token: $token) {
      ok
    }
  }
`;

// Deliberately user-initiated: mail scanners prefetch links, and the token is
// single-use. A button means only the recipient can consume it.
export default function VerifyEmailPage() {
  const [formError, setFormError] = useState("");
  const [verifyEmail, { data, error, loading }] = useMutation(VERIFY_EMAIL);

  const verify = async () => {
    setFormError("");

    const params = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const uid = params.get("uid") || "";
    const token = params.get("token") || "";
    if (!uid || !token) {
      setFormError("This verification link is invalid or incomplete.");
      return;
    }

    window.history.replaceState({}, "", "/verify-email");
    await verifyEmail({ variables: { uid, token } });
  };

  const done = Boolean(data?.emailConfirmation?.ok);
  const message = formError || error?.message || "";

  return (
    <AuthWrapper>
      <Head>
        <title>Verify Email | SellHustle</title>
      </Head>
      <AuthHeader />
      <FormHeader
        heading="Verify your email"
        text="Confirm the address on your account."
      />

      {done ? (
        <p className="mt-7 text-secondary">
          Your email is verified.{" "}
          <Link
            href="/login"
            className="text-primary-blue_dark_2 font-semibold"
          >
            Sign in
          </Link>
          .
        </p>
      ) : (
        <div className="mt-7">
          {message ? <p className="font-xs text-red-600 mb-4">{message}</p> : null}
          <div className="w-full text-center">
            <button
              type="button"
              className="cm__submit__button"
              onClick={verify}
              disabled={loading}
            >
              {loading ? "Verifying…" : "Verify my email"}
            </button>
          </div>
        </div>
      )}
    </AuthWrapper>
  );
}
