import { usePhoneVerification, useResendOtp } from "@/hooks/phoneVerification";
import { useAppSelector } from "@/redux/hooks/hooks";
import React, { useEffect, useState } from "react";
import Message from "../common/Message";
import PhoneVerification from "./PhoneVerification";

const PhoneVerificationContainer = () => {
  const [timer, setTimer] = useState<number>(0);
  const phoneNumber = useAppSelector(
    (state) => state.auth.userDetails?.phoneNumber
  );
  const [success, setSuccess] = useState<boolean>(false);

  // Resent otp
  const resendOtp = useResendOtp();

  // Submit otp
  const { loading, phoneVerification } = usePhoneVerification();

  const handleSubmit = async (otp: string) => {
    const success = await phoneVerification(otp);
    if (success) {
      setSuccess(true);
    }
  };

  const handleResendOtp = async () => {
    const success = await resendOtp.handleResendOtpFunc();
    if (success) {
      createTimer();
    }
  };

  const createTimer = () => {
    const milliSeconds = Date.now();
    const time = milliSeconds + 1000 * 60 * 5;
    setTimer(time);
  };

  useEffect(() => {
    if (loading) {
      Message.loading("verifying", "phoneVerificationMutationLoader");
    } else {
      Message.destroy("phoneVerificationMutationLoader");
    }

    if (resendOtp.loading) {
      Message({
        key: "resendOtpMutationLoader",

        type: "LOADING",
        value: "resending...",
      });
    } else {
      Message.destroy("resendOtpMutationLoader");
    }
  }, [loading, resendOtp, resendOtp.loading]);

  return (
    <PhoneVerification
      phoneVerificationLoading={loading || success}
      resendVericationLoading={resendOtp.loading}
      handleSubmit={handleSubmit}
      handleResendOtp={handleResendOtp}
      phoneNumber={phoneNumber as string}
      timer={timer}
    />
  );
};

export default PhoneVerificationContainer;
