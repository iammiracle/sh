import Link from "next/link";
import * as Yup from "yup";
import { useFormik } from "formik";

import AuthHeader from "../common/AuthHeader";
import FormHeader from "../common/FormHeader";
import {
  EmailInput,
  PasswordInput,
  PhoneNumberInput,
  TextInput,
} from "../common/FormInputs";
import PrivacyCheckbox from "../common/PrivacyCheckbox";
import SubmitButton from "../common/SubmitButton";
import FieldPopover from "./FieldPopover";

export interface RegisterFormikValues {
  lastName: string;
  email: string;
  checked: boolean;
  password: string;
  phoneNumber: string;
  firstName: string;
  phoneCode: string;
}

const ValidationSchema = Yup.object({
  firstName: Yup.string().required("Please enter your first name."),
  lastName: Yup.string().required("Please enter your last name."),
  email: Yup.string()
    .email(
      "The email you entered is incorrect. Please enter a valid email address to continue"
    )
    .required("Please enter your Email."),
  checked: Yup.boolean().oneOf([true, null]),
  password: Yup.string()
    .required("Please enter your password")
    .min(8, "Use at least 8 characters")
    .matches(
      /^(?=.*[A-Za-z])(?=.*\d).+$/,
      "Use at least one letter and one number"
    ),
  phoneNumber: Yup.string().required("Please enter your phone number"),
  phoneCode: Yup.string().required("Please enter your country phone code"),
});

const PHONE_PATTERN =
  /^(?:(?:\(?(?:00|\+)([1-4]\d\d|[1-9]\d?)\)?)?[\-\.\ \\\/]?)?((?:\(?\d{1,}\)?[\-\.\ \\\/]?){0,})(?:[\-\.\ \\\/]?(?:#|ext\.?|extension|x)[\-\.\ \\\/]?(\d+))?$/i;

interface RegisterProps {
  handleSubmit: (values: RegisterFormikValues) => void;
  messages?: string[];
  loading: boolean;
}

const Register = ({ handleSubmit, messages, loading }: RegisterProps) => {
  const formik = useFormik<RegisterFormikValues>({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      checked: false,
      password: "",
      phoneNumber: "",
      phoneCode: "+234",
    },
    validationSchema: ValidationSchema,
    onSubmit: (values: RegisterFormikValues) => {
      if (PHONE_PATTERN.test(values.phoneCode + values.phoneNumber)) {
        handleSubmit({
          ...values,
          phoneNumber: values.phoneCode + values.phoneNumber,
        });
        return;
      }
      formik.setFieldError("phoneNumber", "Please provide a valid phone number");
    },
  });

  const errorFor = (name: keyof RegisterFormikValues) =>
    formik.touched[name] ? formik.errors[name] : undefined;
  const phoneError =
    (formik.touched.phoneNumber && formik.errors.phoneNumber) ||
    (formik.touched.phoneCode && formik.errors.phoneCode);

  return (
    <div className="register">
      <AuthHeader />
      <FormHeader
        heading="Register"
        text="Let's get to know you, so you can start managing your hustle"
      />
      {messages?.map((message) => (
        <div key={message} className="form__header mb-4">
          <p
            className="text-secondary font-bold"
            style={{ fontWeight: 600, color: "red" }}
          >
            {message.toUpperCase()}
          </p>
        </div>
      ))}
      <form onSubmit={formik.handleSubmit}>
        <div className="flex flex-col md:flex-row justify-between w-full items-center my-0 md:my-7">
          <FieldPopover
            overlayClass="name"
            show={Boolean(errorFor("firstName"))}
            error={formik.errors.firstName}
          >
            <div className="w-full">
              <TextInput
                labelTitle="First Name"
                name="firstName"
                placeholder="Enter your First Name"
                value={formik.values.firstName}
                hasError={Boolean(errorFor("firstName"))}
                onChange={formik.handleChange}
              />
            </div>
          </FieldPopover>

          <div />
          <span className="mt-7 md:mt-0 md:inline md:mx-[15px] "></span>

          <FieldPopover
            overlayClass="name"
            show={Boolean(errorFor("lastName"))}
            error={formik.errors.lastName}
          >
            <div className="w-full">
              <TextInput
                labelTitle="Last Name"
                name="lastName"
                placeholder="Enter your Last Name"
                value={formik.values.lastName}
                hasError={Boolean(errorFor("lastName"))}
                onChange={formik.handleChange}
              />
            </div>
          </FieldPopover>
        </div>
        <div className="mt-7 md:mt-0" />

        <FieldPopover
          overlayClass="email"
          show={Boolean(errorFor("email"))}
          error={formik.errors.email}
        >
          <div>
            <EmailInput
              labelTitle="Email"
              name="email"
              value={formik.values.email}
              hasError={Boolean(errorFor("email"))}
              placeholder="Enter your email"
              onChange={formik.handleChange}
            />
          </div>
        </FieldPopover>
        <div className="mt-7" />

        <FieldPopover
          overlayClass="name"
          show={Boolean(phoneError)}
          error={formik.errors.phoneNumber || formik.errors.phoneCode}
        >
          <div>
            <PhoneNumberInput
              labelTitle="Phone Number"
              phoneNumber={formik.values.phoneNumber}
              code={formik.values.phoneCode}
              hasCodeError={Boolean(errorFor("phoneCode"))}
              hasPhoneError={Boolean(errorFor("phoneNumber"))}
              onPhoneChange={formik.handleChange}
              onCodeChange={(value) =>
                formik.setFieldValue("phoneCode", value)
              }
            />
          </div>
        </FieldPopover>
        <div className="mt-7" />

        <FieldPopover
          overlayClass="password"
          show={Boolean(errorFor("password"))}
          error={formik.errors.password}
        >
          <div>
            <PasswordInput
              labelTitle="Password"
              name="password"
              value={formik.values.password}
              hasError={Boolean(errorFor("password"))}
              placeholder="Enter your password"
              onChange={formik.handleChange}
            />
          </div>
        </FieldPopover>
        <div className="mt-7" />

        <PrivacyCheckbox
          hasError={Boolean(errorFor("checked"))}
          onChange={(event) =>
            formik.setFieldValue("checked", event.target.checked)
          }
          checked={formik.values.checked}
        />
        <div className="mt-7" />
        <SubmitButton title="Register Now" disabled={loading} />
        <div className="mt-7" />
        <h4 className="register__overline text-secondary">
          <span className="font-xs">or</span>
        </h4>
        <div className="mt-4" />
        <p className="text-secondary text-center font-base">
          Already have an account?
          <Link href="/login" className="ml-1 text-primary-blue_dark_2">
            Sign in instead
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
