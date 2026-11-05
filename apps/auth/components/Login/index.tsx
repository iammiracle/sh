import React, { useEffect, useState } from "react";
import Login from "./Login";
import Message from "../common/Message";
import { useLogin } from "@/hooks/login";

const LoginContainer = () => {
  const [success, setSuccess] = useState<boolean>(false);

  const { handleLoginFunc, loading } = useLogin();

  const handleLogin = async (values: { email: string; password: string }) => {
    const success = await handleLoginFunc(values.email, values.password, true);
    if (success) {
      setSuccess(true);
    }
  };
  // Loading state
  useEffect(() => {
    if (loading) {
      Message({
        value: "You will be logged in shortly. Just a sec",
        type: "LOADING",
        key: "loginMutationLoader",
      });
    } else {
      Message.destroy("loginMutationLoader");
    }
  }, [loading]);

  return <Login handleSubmit={handleLogin} loading={loading || success} />;
};

export default LoginContainer;
