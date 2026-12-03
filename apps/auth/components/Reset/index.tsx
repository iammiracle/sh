import { useRequestresetpasswordMutation } from "@/graphql/shgraphql/schema";
import React, { useEffect } from "react";
import Message from "../common/Message";
import ResetForm from "./Reset";

const ResetContainer = () => {
  const [request, { loading }] = useRequestresetpasswordMutation({
    onCompleted: (data) => {
      if (data.requestResetPassword?.ok) {
        Message.success(
          "If that email is registered, a reset link is on its way."
        );
      }
      if (data?.requestResetPassword?.errors) {
        Message.error(data.requestResetPassword.errors[0]?.messages as string);
      }
    },
    onError: (error) => {
      Message.error(error.message);
    },
  });

  const handleSubmit = (email: string) => {
    request({ variables: { email } });
  };
  useEffect(() => {
    if (loading) {
      Message.loading("Sending request!", "requestPasswordResetLoader");
    } else {
      Message.destroy("requestPasswordResetLoader");
    }
  }, [loading]);
  return <ResetForm handleSubmit={handleSubmit} loading={loading} />;
};

export default ResetContainer;
