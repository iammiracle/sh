import * as Yup from "yup";
import { useFormik } from "formik";
import OtpInput from "react-otp-input";
import AuthHeader from "../common/AuthHeader";
import FormHeader from "../common/FormHeader";
import SubmitButton from "../common/SubmitButton";
import { Statistic } from "antd";

interface FormikValues {
  otp: string;
}

const ValidationSchema = Yup.object({
  otp: Yup.string().length(6),
});

interface EmailVerificationProps {
  handleSubmit: (otp: string) => void;
  handleResendOtp: () => void;
  phoneNumber: string;
  phoneVerificationLoading: boolean;
  resendVericationLoading: boolean;
  timer: number;
}

const EmailVerification = ({
  handleSubmit,
  handleResendOtp,
  phoneNumber,
  phoneVerificationLoading,
  resendVericationLoading,
  timer,
}: EmailVerificationProps) => {
  const formik = useFormik<FormikValues>({
    initialValues: {
      otp: "",
    },
    validationSchema: ValidationSchema,
    onSubmit: (values: FormikValues) => {
      handleSubmit(values.otp);
    },
  });

  const handleChange = (otp: string) => formik.setFieldValue("otp", otp);

  return (
    <div className="phone__verification">
      <AuthHeader />
      <FormHeader
        heading="Phone Verification"
        text="Please enter the 6-Digit code sent to your phone number"
      />
      <form onSubmit={formik.handleSubmit}>
        <div className="mt-7" />
        <OtpInput
          value={formik.values.otp}
          onChange={handleChange}
          numInputs={6}
          className="phone__verification__otp"
          containerStyle={{
            flexWrap: "wrap",
            justifyContent: "space-between",
          }}
        />
        <div className="mt-7">
          <p
            className="font-base text-secondary"
            style={{
              fontWeight: 400,
            }}
          >
            A verification code is sent to {phoneNumber}
          </p>
          <div className="mt-7" />
          <SubmitButton
            title="Verify"
            disabled={
              formik.values.otp.length !== 6 || phoneVerificationLoading
            }
          />
        </div>
      </form>
      <div className="mt-7" />
      <h4 className="phone__verification__overline text-secondary">
        <span className="font-xs">or</span>
      </h4>
      <div className="mt-4" />
      <p className="text-secondary text-center font-base">
        Didn&lsquo;t get a code?
        <button
          onClick={() => {
            handleResendOtp();
          }}
          className="ml-1 text-primary-blue_dark_2"
          disabled={resendVericationLoading || timer > Date.now()}
        >
          Resend now
        </button>
      </p>
      {timer > Date.now() && (
        <div className="text-secondary my-3 opacity-75 text-center font-xs">
          <Statistic.Timer type="countdown" title=" Retry after" value={timer} format="mm:ss" />
        </div>
      )}
    </div>
  );
};

export default EmailVerification;
