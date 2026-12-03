import Message from "@/components/common/Message";
import {
  usePhonenumberverificationMutation,
  useResendphoneverificationotpMutation,
} from "@/graphql/shgraphql/schema";
import { useRouter } from "next/router";

export const usePhoneVerification = () => {
  const router = useRouter();

  const [verify, { loading }] = usePhonenumberverificationMutation({
    onError: (error) => {
      Message.error(error.message);
    },
    onCompleted: (data) => {
      // Log in again after verification. The login response decides whether
      // this merchant already has a store, so a page reload cannot send an
      // existing merchant to store creation.
      if (data.checkPhoneNumber?.ok) {
        router.push("/login");
        return;
      }

      if (!data.checkPhoneNumber?.errors && !data.checkPhoneNumber?.ok) {
        Message.error("check you token!");
      }
      if (data.checkPhoneNumber?.errors) {
        Message.error(data.checkPhoneNumber.errors[0]?.messages as string);
      }
    },
  });

  const phoneVerification = async (code: string): Promise<boolean> => {
    const { data } = await verify({ variables: { code } });
    if (data?.checkPhoneNumber?.ok) {
      return true;
    }

    return false;
  };

  return { phoneVerification, loading };
};

export const useResendOtp = () => {
  const [resendOtp, { loading }] = useResendphoneverificationotpMutation({
    onCompleted: (data) => {
      if (data.resendPhoneVerification?.ok) {
        Message.success("Otp sent successfully!");
      }
      if (data.resendPhoneVerification?.errors) {
        Message.error(
          data.resendPhoneVerification.errors[0]?.messages as string
        );
      }
    },
    onError: (error) => {
      Message.error(error.message);
    },
  });

  const handleResendOtpFunc = async (): Promise<boolean> => {
    const { data } = await resendOtp();
    if (data?.resendPhoneVerification?.ok) {
      return true;
    }
    return false;
  };

  return { loading, handleResendOtpFunc };
};
