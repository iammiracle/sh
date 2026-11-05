import Message from "@/components/common/Message";
import {
  usePhonenumberverificationMutation,
  useResendphoneverificationotpMutation,
} from "@/graphql/shgraphql/schema";
import { useAppSelector } from "@/redux/hooks/hooks";
import { useRouter } from "next/router";

export const usePhoneVerification = () => {
  const router = useRouter();
  const { tenants } = useAppSelector((state) => state.auth);

  const [verify, { loading }] = usePhonenumberverificationMutation({
    onError: (error) => {
      Message.error(error.message);
    },
    onCompleted: (data) => {
      // If user has no tenants, route to business
      if (data.checkPhoneNumber?.ok) {
        if (tenants.length !== 0) {
          router.push("/login");
          return;
        }
        router.push("/business");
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
