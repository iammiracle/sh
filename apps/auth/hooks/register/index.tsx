import Message from "@/components/common/Message";
import { useCreate_UserMutation } from "@/graphql/shgraphql/schema";

interface Props {
  lastName: string;
  email: string;
  password: string;
  phoneNumber: string;
  firstName: string;
}

export const useRegisterUser = () => {
  const [registerUser, { error, loading ,data}] = useCreate_UserMutation({
    onError: (error) => {
      Message.error(error.message);
    },
    onCompleted: (data) => {
      if (data?.createUser?.errors && data.createUser?.errors?.length > 0) {
        const errors = data.createUser.errors.map((error) => {
          return error?.messages!;
        });
        Message.error(errors[0]);
      }
    },
  });
  const registerFunc = async (values: Props): Promise<boolean> => {
    const { data } = await registerUser({
      variables: {
        input: {
          email: values.email,
          firstName: values.firstName,
          lastName: values.lastName,
          password: values.password,
          phoneNumber: values.phoneNumber,
        },
      },
    });

    if (data?.createUser?.ok) {
      return true;
    }
    return false;
  };

  return { registerFunc, loading, error,data };
};
