import Message from "@/components/common/Message";
import { useRegister_BusinessMutation } from "@/graphql/shgraphql/schema";
import { useAppSelector } from "@/redux/hooks/hooks";

export const useCreateStore = () => {
  const refreshToken = useAppSelector((state) => state.auth.refreshToken);
  const [createStore, { loading, data }] = useRegister_BusinessMutation({
    onError: (error) => {
      Message.error(error.message);
    },
    onCompleted: (data) => {
      if (data.createStore?.errors) {
        Message.error(data.createStore.errors[0]?.messages[0] as string);
      }
      if (data.createStore?.ok) {
        Message.success("Business created successfully!");

        location.href = (data.createStore.store?.tenant.domains![0]!.url +
          "/store/auth/" +
          refreshToken) as string;
      }
    },
  });

  const handleCreateStore = async (businessName: string): Promise<boolean> => {
    const { data } = await createStore({
      variables: {
        input: {
          // country: "KE",
          // city: "Nairobi",
          // postalZipCode: "code",
          storeCurrency: "NGN",
          // state: "state",
          // street: "Street",
          businessName,
        },
      },
    });

    if (data?.createStore?.ok) {
      return true;
    }

    return false;
  };

  return { loading, handleCreateStore, data };
};
