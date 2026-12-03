import Head from "next/head";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { gql, useMutation } from "@apollo/client";
import AuthWrapper from "@/components/AuthWrapper";
import AuthHeader from "@/components/common/AuthHeader";
import FormHeader from "@/components/common/FormHeader";
import { PasswordInput } from "@/components/common/FormInputs";
import SubmitButton from "@/components/common/SubmitButton";

const RESET_PASSWORD = gql`
  mutation ResetPassword($uid: String!, $token: String!, $password: String!) {
    resetPassword(uid: $uid, token: $token, password: $password) {
      ok
    }
  }
`;

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");
  const [resetPassword, { data, error, loading }] = useMutation(RESET_PASSWORD);

  // Read the fragment when the form is submitted, not in an effect. The token
  // never touches state or a server log, and is removed from the address bar
  // before the request goes out.
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");

    const params = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const uid = params.get("uid") || "";
    const token = params.get("token") || "";
    if (!uid || !token) {
      setFormError("This reset link is invalid or incomplete.");
      return;
    }

    window.history.replaceState({}, "", "/reset-password");
    await resetPassword({ variables: { uid, token, password } });
  };

  const done = Boolean(data?.resetPassword?.ok);
  const message = formError || error?.message || "";

  return (
    <AuthWrapper>
      <Head>
        <title>Reset Password | SellHustle</title>
      </Head>
      <AuthHeader />
      <FormHeader
        heading="Reset password"
        text="Choose a new password for your account."
      />

      {done ? (
        <div className="mt-7">
          <p className="text-secondary">Your password has been reset.</p>
          <p className="mt-4">
            <Link
              href="/login"
              className="text-primary-blue_dark_2 font-semibold"
            >
              Sign in
            </Link>
          </p>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-7">
          <PasswordInput
            labelTitle="New password"
            name="password"
            value={password}
            hasError={Boolean(message)}
            placeholder="Enter a new password"
            onChange={(event) => setPassword(event.target.value)}
          />
          {message ? <p className="font-xs text-red-600 mt-2">{message}</p> : null}
          <div className="mt-7" />
          <SubmitButton
            title="Reset password"
            disabled={loading || password.length < 8}
          />
        </form>
      )}
    </AuthWrapper>
  );
}
