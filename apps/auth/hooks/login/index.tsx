import Message from "@/components/common/Message";
import { useLoginMutation } from "@/graphql/shgraphql/schema";
import { LOGIN } from "@/redux/auth/auth.reducer";
import { useAppDispatch } from "@/redux/hooks/hooks";
import { useRouter } from "next/router";

import { redirect } from "../../lib/redirect";

export const useLogin = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [login, { loading }] = useLoginMutation({
    onError: (error) => {
      Message({ value: error.message, type: "ERROR" });
      router.replace("/login");
    },

    onCompleted: (data) => {
      if (data.tokenAuth) {
        dispatch(
          LOGIN({
            tenants:
              data.tokenAuth.user?.stores?.map((store) => ({
                id: store?.id || "",
                businessName: store?.name || "",
              })) || [],
            domains: "",
            userDetails: {
              email: data.tokenAuth.user?.email as string,
              phoneNumber: data.tokenAuth.user?.phoneNumber as string,
            },
          })
        );

        // Tokens live in HttpOnly cookies; only non-sensitive display data is
        // kept locally.
        localStorage.removeItem("refreshToken");
        localStorage.setItem(
          "user",
          JSON.stringify({
            email: data.tokenAuth.user?.email,
            phoneNumber: data.tokenAuth.user?.phoneNumber,
          })
        );

        //PERFORM POST LOGIN CHECKS

        if (!data.tokenAuth.user?.phoneVerified) {
          router.replace("/phone-verification");
          return;
        }
        if (
          (data.tokenAuth.user?.stores?.length || 0) === 0 &&
          data.tokenAuth.user?.phoneVerified
        ) {
          router.replace("/business");
          return;
        }
        Message({ value: "Login successful", type: "SUCCESS" });

        const storeUrl = data.tokenAuth.user?.stores?.[0]?.domains?.[0]?.url;
        if (!storeUrl || !data.tokenAuth.authCode) {
          Message.error("Your store is not ready yet. Please contact support.");
          return;
        }
        // The code is a URL fragment, so nginx/proxy access logs never see it.
        redirect(`${storeUrl}/store/auth#${data.tokenAuth.authCode}`);
      }
    },
  });

  const handleLoginFunc = async (
    email: string,
    password: string,
    clearLocalStorageAFterWards: boolean
  ): Promise<boolean> => {
    if (clearLocalStorageAFterWards) {
      // Drop stale guest/onboarding state before the response handler stores
      // the non-sensitive profile for this session.
      localStorage.clear();
    }

    const { data } = await login({
      variables: {
        email,
        password,
      },
    });

    return Boolean(data?.tokenAuth?.user);
  };

  return { handleLoginFunc, loading };
};
