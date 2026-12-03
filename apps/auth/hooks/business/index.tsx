import Message from "@/components/common/Message";
import { useRegister_BusinessMutation } from "@/graphql/shgraphql/schema";
import { redirect } from "../../lib/redirect";

export const useCreateStore = () => {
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

        const storeUrl = data.createStore.store?.domains?.[0]?.url;
        if (!storeUrl || !data.createStore.authCode) {
          Message.error("Your store is not ready yet. Please contact support.");
          return;
        }
        // Fragment, not path: the exchange code never reaches access logs.
        redirect(`${storeUrl}/store/auth#${data.createStore.authCode}`);
      }
    },
  });

  const handleCreateStore = async (name: string): Promise<boolean> => {
    const { data } = await createStore({
      variables: {
        input: {
          storeCurrency: "NGN",
          name,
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
