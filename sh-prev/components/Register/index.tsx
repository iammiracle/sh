import { useLogin } from "@/hooks/login";
import { useRegisterUser } from "@/hooks/register";
import React, { useEffect, useState } from "react";
import Message from "../common/Message";
import Register, { RegisterFormikValues } from "./Register";

const RegisterContainer = () => {
  const [messages, setMessages] = useState<string[]>([]);
  // Login user
  const login = useLogin();

  // Register user
  const { error, loading, registerFunc, data } = useRegisterUser();
  const [success, setSuccess] = useState<boolean>(false);

  // register errors
  useEffect(() => {
    error?.message && setMessages([error?.message as string]);
    if (data?.createUser?.errors) {
      setMessages(
        data.createUser?.errors?.map((error) => error?.messages as string)
      );
    }
  }, [error, data]);

  const handleRegister = async (values: RegisterFormikValues) => {
    setMessages([]);
    // Step 1. Register user
    let success = await registerFunc({
      email: values.email,
      firstName: values.firstName,
      lastName: values.lastName,
      password: values.password,
      phoneNumber: values.phoneNumber,
    });
    if (!success) {
      Message.destroy("registerMutationLoader");

      return;
    }

    // If successful, Step 2. Login user
    success = await login.handleLoginFunc(values.email, values.password, false);
    if (success) {
      setSuccess(true);
    }
    Message.destroy("registerMutationLoader");
  };

  useEffect(() => {
    if (loading || login.loading) {
      Message({
        type: "LOADING",
        key: "registerMutationLoader",

        value: "Relax while we create your user account.",
      });
    } else {
      Message.destroy("registerMutationLoader");
    }
  }, [loading, login.loading]);

  return (
    <Register
      loading={loading || login.loading || success}
      handleSubmit={handleRegister}
      messages={messages}
    />
  );
};

export default RegisterContainer;
